# UltraStock AI

AI-driven stock market prediction and visualization platform with React frontend and Streamlit backend.

## Features

- 📊 Real-time stock data analysis
- 🤖 AI-powered stock predictions
- 📈 Interactive charts and visualizations
- 💬 AI analyst chatbot
- 🔐 User authentication
- 📱 Responsive design

## Tech Stack

**Frontend:**
- React 18
- Vite
- React Router
- Recharts
- TailwindCSS
- Axios

**Backend:**
- Python 3.12
- Streamlit
- yfinance
- Plotly
- LangChain
- Groq AI
- scikit-learn

## Setup

### Prerequisites

- Python 3.12+
- Node.js 18+
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd ultrastock-aicd ultrastock-ai
```

2. Create and activate virtual environment:
```bash
python -m venv .venv
.venv\Scripts\activate  # Windows
source .venv/bin/activate  # Linux/Mac
```

3. Install dependencies:
```bash
pip install streamlit yfinance plotly pandas numpy scikit-learn langchain-community langchain-groq langchain-huggingface sentence-transformers faiss-cpu
```

4. Set up environment variables:
```bash
# Copy the example file
cp ../.env.example ../.env

# Edit .env and add your GROQ_API_KEY
```

5. Run the backend:
```bash
streamlit run app.py
```

The backend will be available at http://localhost:8501

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be available at http://localhost:3000

## Usage

1. Start the backend server (Streamlit) on port 8501
2. Start the frontend server (Vite) on port 3000
3. Open http://localhost:3000 in your browser
4. Register/Login to access the dashboard
5. Explore stock predictions and AI analysis features

## Environment Variables

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Get your Groq API key from: https://console.groq.com

## License

MIT

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.
