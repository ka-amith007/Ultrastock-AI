import os
from datetime import timedelta

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st
import yfinance as yf
from dotenv import find_dotenv, load_dotenv
from sklearn.linear_model import LinearRegression


# ─── Load Environment Variables ───────────────────────────────────────────────
# Finds a .env file in the current/parent directories.
load_dotenv(find_dotenv())

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
AI_ENABLED = bool(GROQ_API_KEY)


# ─── Compute Indicators ───────────────────────────────────────────────────────
def compute_indicators(hist: pd.DataFrame) -> pd.DataFrame:
    hist = hist.copy()
    hist["SMA_50"] = hist["Close"].rolling(window=50, min_periods=1).mean()
    hist["SMA_200"] = hist["Close"].rolling(window=200, min_periods=1).mean()

    delta = hist["Close"].diff()
    gain = delta.where(delta > 0, 0)
    loss = -delta.where(delta < 0, 0)

    avg_gain = gain.rolling(window=14, min_periods=1).mean()
    avg_loss = loss.rolling(window=14, min_periods=1).mean()
    rs = avg_gain / (avg_loss.replace(0, 1e-9))
    hist["RSI"] = 100 - (100 / (1 + rs))
    return hist


# ─── Plotting Functions ───────────────────────────────────────────────────────
def plot_candlestick(hist: pd.DataFrame, ticker: str) -> go.Figure:
    fig = go.Figure(
        [
            go.Candlestick(
                x=hist.index,
                open=hist["Open"],
                high=hist["High"],
                low=hist["Low"],
                close=hist["Close"],
                name=ticker,
            )
        ]
    )
    fig.update_layout(title=f"{ticker} Candlestick Chart", xaxis_title="Date", yaxis_title="Price")
    return fig


def plot_sma(hist: pd.DataFrame, ticker: str) -> go.Figure:
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=hist.index, y=hist["Close"], name="Close"))
    fig.add_trace(go.Scatter(x=hist.index, y=hist["SMA_50"], name="SMA 50"))
    fig.add_trace(go.Scatter(x=hist.index, y=hist["SMA_200"], name="SMA 200"))
    fig.update_layout(title=f"{ticker} SMA Chart", xaxis_title="Date", yaxis_title="Price")
    return fig


def plot_rsi(hist: pd.DataFrame, ticker: str) -> go.Figure:
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=hist.index, y=hist["RSI"], name="RSI"))
    fig.update_layout(title=f"{ticker} RSI", yaxis=dict(range=[0, 100]))
    fig.add_hline(y=70, line_dash="dash", line_color="red")
    fig.add_hline(y=30, line_dash="dash", line_color="green")
    return fig


# ─── Forecast ────────────────────────────────────────────────────────────────
def forecast_price(hist: pd.DataFrame) -> pd.DataFrame:
    hist_reset = hist.copy().reset_index()
    # yfinance returns a DateTimeIndex; reset_index creates a date column (name may vary)
    date_col = hist_reset.columns[0]

    hist_reset["t"] = np.arange(len(hist_reset))
    model = LinearRegression()
    model.fit(hist_reset[["t"]], hist_reset["Close"])

    future_days = 7
    future_t = np.arange(len(hist_reset), len(hist_reset) + future_days)
    preds = model.predict(future_t.reshape(-1, 1))

    last_date = pd.to_datetime(hist_reset[date_col].iloc[-1])
    future_dates = [last_date + timedelta(days=i + 1) for i in range(future_days)]
    return pd.DataFrame({"Date": future_dates, "Predicted_Price": preds})


def plot_forecast(hist: pd.DataFrame, forecast_df: pd.DataFrame, ticker: str) -> go.Figure:
    fig = go.Figure()
    fig.add_trace(go.Scatter(x=hist.index, y=hist["Close"], mode="lines", name="Actual"))
    fig.add_trace(
        go.Scatter(
            x=forecast_df["Date"],
            y=forecast_df["Predicted_Price"],
            mode="lines+markers",
            name="Forecast",
            line=dict(dash="dash"),
        )
    )
    fig.update_layout(title=f"🔮 {ticker} 7-Day Price Forecast", xaxis_title="Date", yaxis_title="Price")
    return fig


# ─── Initialize LLM Chain (optional) ─────────────────────────────────────────
def initialize_chain():
    if not AI_ENABLED:
        return None

    from langchain_groq import ChatGroq

    return ChatGroq(model="llama-3.3-70b-versatile", temperature=0.2)


# ─── Fetch Stock Data ─────────────────────────────────────────────────────────
def fetch_stock_data(ticker: str) -> pd.DataFrame:
    tk = yf.Ticker(ticker)
    return tk.history(period="6mo", interval="1d")


# ─── Main App ────────────────────────────────────────────────────────────────
def main():
    st.set_page_config(page_title="Smart Stock Dashboard", layout="wide")
    st.title("📊 Smart Stock Dashboard — Analyst + Forecast")

    if not AI_ENABLED:
        st.info("AI Analyst is disabled because GROQ_API_KEY is not set. Charts and forecasting still work.")

    if "chain" not in st.session_state:
        st.session_state.chain = initialize_chain()
    if "chat_history" not in st.session_state:
        st.session_state.chat_history = []

    tickers = st.sidebar.multiselect(
        "Select Stocks (for comparison or analysis)",
        ["AAPL", "MSFT", "GOOG", "TSLA", "AMZN", "META"],
        default=["AAPL"],
    )

    if st.sidebar.button("Fetch Data"):
        st.session_state.stock_data = {}
        st.session_state.forecast_data = {}
        for tk in tickers:
            hist = fetch_stock_data(tk)
            if not hist.empty:
                st.session_state.stock_data[tk] = compute_indicators(hist)
                st.session_state.forecast_data[tk] = forecast_price(hist)

    chart_option = st.sidebar.radio(
        "Choose chart type:",
        ["Candlestick", "SMA", "RSI", "Forecast"],
        horizontal=False,
    )

    if "stock_data" in st.session_state:
        for tk, hist in st.session_state.stock_data.items():
            st.markdown(f"### 📈 {tk}")
            if chart_option == "Candlestick":
                st.plotly_chart(plot_candlestick(hist, tk), use_container_width=True)
            elif chart_option == "SMA":
                st.plotly_chart(plot_sma(hist, tk), use_container_width=True)
            elif chart_option == "RSI":
                st.plotly_chart(plot_rsi(hist, tk), use_container_width=True)
            elif chart_option == "Forecast":
                forecast_df = st.session_state.forecast_data[tk]
                st.plotly_chart(plot_forecast(hist, forecast_df, tk), use_container_width=True)
            st.divider()

    st.subheader("💬 Ask the AI Analyst")
    user_input = st.text_input("Ask about trends, comparisons, or predictions:")

    if st.button("Send"):
        if not st.session_state.chain:
            st.warning("AI Analyst is disabled. Set GROQ_API_KEY to enable it.")
            return
        if not user_input.strip():
            st.warning("Please enter a question.")
            return

        if "stock_data" in st.session_state and tickers:
            context_lines = []
            for tk in tickers:
                if tk not in st.session_state.stock_data:
                    continue
                hist = st.session_state.stock_data[tk]
                forecast_df = st.session_state.forecast_data[tk]

                sma_trend = "↑" if hist["SMA_50"].iloc[-1] > hist["SMA_50"].iloc[-2] else "↓"
                rsi_trend = "↑" if hist["RSI"].iloc[-1] > hist["RSI"].iloc[-2] else "↓"

                context_lines.append(
                    (
                        f"Ticker: {tk}\n"
                        f"Latest Close: {hist['Close'].iloc[-1]:.2f}\n"
                        f"RSI: {hist['RSI'].iloc[-1]:.2f} {rsi_trend}\n"
                        f"SMA_50: {hist['SMA_50'].iloc[-1]:.2f} {sma_trend}\n"
                        f"SMA_200: {hist['SMA_200'].iloc[-1]:.2f}\n"
                        f"Forecast 7-Day Price: {forecast_df['Predicted_Price'].iloc[-1]:.2f}\n"
                    )
                )
            context = "\n\n".join(context_lines) if context_lines else "No data loaded."
        else:
            context = "No data loaded."

        prompt = (
            "You are a financial analyst. Use the following context to answer the question. "
            "Give concise, data-driven insights with actionable takeaways.\n\n"
            f"Context:\n{context}\n\nQuestion: {user_input}"
        )

        response = st.session_state.chain.invoke(prompt)
        st.session_state.chat_history.append({"question": user_input, "answer": response.content})
        st.write("### Answer:")
        st.write(response.content)


if __name__ == "__main__":
    main()
