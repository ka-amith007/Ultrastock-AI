import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area, BarChart, Bar, ComposedChart, Cell } from 'recharts'
import { Brain, TrendingUp, AlertCircle, Sparkles, ChevronDown } from 'lucide-react'
import { useStock } from '../context/StockContext'

// Custom Candlestick Shape
const Candlestick = (props) => {
  const { x, y, width, height, payload } = props
  const { open, close, high, low } = payload

  const isGreen = close > open
  const color = isGreen ? '#10b981' : '#ef4444'
  const candleWidth = width * 0.5
  const candleX = x + (width - candleWidth) / 2
  
  const topWickY = Math.min(y, y + height)
  const bottomWickY = Math.max(y, y + height)
  const wickX = x + width / 2
  
  return (
    <g>
      {/* High-Low Wick */}
      <line
        x1={wickX}
        y1={topWickY - Math.abs(high - Math.max(open, close)) * (height / Math.abs(close - open))}
        x2={wickX}
        y2={bottomWickY + Math.abs(low - Math.min(open, close)) * (height / Math.abs(close - open))}
        stroke={color}
        strokeWidth={1}
      />
      {/* Open-Close Candle Body */}
      <rect
        x={candleX}
        y={y}
        width={candleWidth}
        height={Math.abs(height)}
        fill={color}
        stroke={color}
        strokeWidth={1}
      />
    </g>
  )
}

/**
 * Predictions Page Component
 * AI-powered stock price predictions and forecasts
 */
function Predictions({ onLogout }) {
  const [chartType, setChartType] = useState('SMA') // Default to SMA
  const { selectedStock, setSelectedStock } = useStock()

  // Available stocks for prediction
  const availableStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corp.' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.' },
    { symbol: 'META', name: 'Meta Platforms Inc.' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.' },
    { symbol: 'TSLA', name: 'Tesla Inc.' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.' },
    { symbol: 'NFLX', name: 'Netflix Inc.' },
    { symbol: 'AMD', name: 'Advanced Micro Devices Inc.' },
    { symbol: 'INTC', name: 'Intel Corporation' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
    { symbol: 'BAC', name: 'Bank of America Corp.' },
    { symbol: 'WMT', name: 'Walmart Inc.' },
    { symbol: 'KO', name: 'Coca-Cola Co.' },
    { symbol: 'PEP', name: 'PepsiCo Inc.' }
  ]

  // Generate forecast data based on selected stock
  const generateForecastData = (symbol) => {
    const basePrice = {
      'AAPL': 200.00, 'MSFT': 412.45, 'GOOGL': 142.68, 'META': 325.50,
      'NVDA': 875.28, 'TSLA': 242.18, 'AMZN': 178.35, 'NFLX': 445.20,
      'AMD': 155.80, 'INTC': 42.50, 'JPM': 152.80, 'BAC': 33.45,
      'WMT': 168.90, 'KO': 58.75, 'PEP': 172.30
    }[symbol] || 100

    const data = []
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']
    let currentPrice = basePrice - 10
    
    // Generate 180 days of data (6 months)
    for (let i = 0; i < 180; i++) {
      const monthIndex = Math.floor(i / 30)
      const dayInMonth = (i % 30) + 1
      
      // Realistic price movement
      const dailyChange = (Math.random() - 0.48) * 4 // Slight upward bias
      currentPrice += dailyChange
      
      const volatility = 2 + Math.random() * 2
      const open = currentPrice + (Math.random() - 0.5) * volatility
      const close = currentPrice + (Math.random() - 0.5) * volatility
      const high = Math.max(open, close) + Math.random() * volatility
      const low = Math.min(open, close) - Math.random() * volatility
      
      const isActual = i < 175
      
      data.push({
        date: `${months[monthIndex]} ${Math.floor(dayInMonth / 3) * 3 + 1}`,
        fullDate: `${months[monthIndex]} ${dayInMonth}, 2025`,
        actual: isActual ? close : null,
        predicted: close,
        lower: close - 5,
        upper: close + 5,
        sma20: currentPrice - 0.5,
        sma50: currentPrice - 1.5,
        rsi: 30 + Math.random() * 40,
        open: open,
        high: high,
        low: low,
        close: close,
        volume: Math.floor(50000000 + Math.random() * 100000000)
      })
    }
    
    return data
  }

  const forecastData = generateForecastData(selectedStock)
  const currentStock = availableStocks.find(s => s.symbol === selectedStock)
  const currentPrice = forecastData[4]?.actual || 0
  const predictedPrice = forecastData[10]?.predicted || 0
  const priceChange = ((predictedPrice - currentPrice) / currentPrice * 100).toFixed(2)

  const predictions = [
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      current: 178.25,
      predicted: 188.00,
      confidence: 87,
      direction: 'up',
      recommendation: 'Strong Buy'
    },
    {
      symbol: 'GOOGL',
      name: 'Alphabet Inc.',
      current: 142.68,
      predicted: 148.50,
      confidence: 82,
      direction: 'up',
      recommendation: 'Buy'
    },
    {
      symbol: 'TSLA',
      name: 'Tesla Inc.',
      current: 242.18,
      predicted: 235.20,
      confidence: 75,
      direction: 'down',
      recommendation: 'Hold'
    },
    {
      symbol: 'MSFT',
      name: 'Microsoft Corp.',
      current: 412.45,
      predicted: 425.80,
      confidence: 89,
      direction: 'up',
      recommendation: 'Strong Buy'
    }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-800 border border-dark-700 rounded-lg p-3 shadow-xl">
          <p className="text-dark-400 text-xs mb-2">{payload[0].payload.date}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-white text-sm font-medium">
              {entry.name}: ${entry.value?.toFixed(2)}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <Layout onLogout={onLogout}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">AI Predictions</h1>
            <p className="text-dark-400">Machine learning-powered price forecasts and recommendations</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-lg">
            <Brain className="w-5 h-5 text-primary-400" />
            <span className="text-primary-400 font-medium">AI Powered</span>
          </div>
        </div>

        {/* Forecast Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Stock Selector Dropdown */}
              <div className="relative">
                <select
                  value={selectedStock}
                  onChange={(e) => setSelectedStock(e.target.value)}
                  className="appearance-none bg-dark-700 text-white px-4 py-3 pr-10 rounded-lg font-semibold cursor-pointer hover:bg-dark-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 border border-dark-600"
                >
                  {availableStocks.map((stock) => (
                    <option key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} - {stock.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-400 pointer-events-none" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">7-Day Price Forecast</h2>
                <p className="text-dark-400 text-sm">{currentStock?.symbol} - {currentStock?.name}</p>
              </div>
            </div>
            
            {/* Chart Type Selection */}
            <div className="flex flex-col gap-2">
              <p className="text-dark-400 text-xs font-medium">Choose chart type:</p>
              <div className="flex gap-2">
                {['Candlestick', 'SMA', 'RSI', 'Forecast'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setChartType(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      chartType === type
                        ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                        : 'bg-dark-700 text-dark-300 hover:bg-dark-600 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'Candlestick' ? (
                <ComposedChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis 
                    dataKey="date" 
                    stroke="#64748b" 
                    style={{ fontSize: '11px' }}
                    interval={Math.floor(forecastData.length / 10)}
                  />
                  <YAxis 
                    stroke="#64748b" 
                    style={{ fontSize: '12px' }} 
                    domain={['auto', 'auto']}
                  />
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload
                        return (
                          <div className="bg-dark-800 border border-dark-700 rounded-lg p-3 shadow-xl">
                            <p className="text-dark-400 text-xs mb-2">{data.fullDate}</p>
                            <div className="space-y-1">
                              <p className="text-white text-sm"><span className="text-dark-400">Open:</span> ${data.open?.toFixed(2)}</p>
                              <p className="text-white text-sm"><span className="text-dark-400">High:</span> ${data.high?.toFixed(2)}</p>
                              <p className="text-white text-sm"><span className="text-dark-400">Low:</span> ${data.low?.toFixed(2)}</p>
                              <p className="text-white text-sm font-semibold"><span className="text-dark-400">Close:</span> ${data.close?.toFixed(2)}</p>
                              <p className="text-dark-400 text-xs mt-1">Volume: {(data.volume / 1000000).toFixed(1)}M</p>
                            </div>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar 
                    dataKey="close" 
                    shape={(props) => <Candlestick {...props} />}
                    isAnimationActive={false}
                  >
                    {forecastData.map((entry, index) => (
                      <Cell key={`cell-${index}`} />
                    ))}
                  </Bar>
                </ComposedChart>
              ) : chartType === 'SMA' ? (
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={['dataMin - 5', 'dataMax + 5']} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Price" />
                  <Line type="monotone" dataKey="sma20" stroke="#f59e0b" strokeWidth={2} dot={false} name="SMA 20" />
                  <Line type="monotone" dataKey="sma50" stroke="#8b5cf6" strokeWidth={2} dot={false} name="SMA 50" />
                </LineChart>
              ) : chartType === 'RSI' ? (
                <AreaChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area type="monotone" dataKey="rsi" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} name="RSI" />
                  <Line y={70} stroke="#ef4444" strokeDasharray="5 5" />
                  <Line y={30} stroke="#10b981" strokeDasharray="5 5" />
                </AreaChart>
              ) : (
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={['dataMin - 5', 'dataMax + 5']} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="upper" stroke="#64748b" strokeWidth={1} dot={false} strokeDasharray="5 5" name="Upper Bound" />
                  <Line type="monotone" dataKey="lower" stroke="#64748b" strokeWidth={1} dot={false} strokeDasharray="5 5" name="Lower Bound" />
                  <Line type="monotone" dataKey="predicted" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9', r: 4 }} name="Predicted" />
                  <Line type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} name="Actual" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Prediction Summary */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-dark-700">
            <div>
              <p className="text-dark-400 text-xs mb-1">Current Price</p>
              <p className="text-white font-semibold text-lg">${currentPrice.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-dark-400 text-xs mb-1">7-Day Target</p>
              <p className={`font-semibold text-lg ${parseFloat(priceChange) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                ${predictedPrice.toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-dark-400 text-xs mb-1">Expected Change</p>
              <p className={`font-semibold text-lg ${parseFloat(priceChange) >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {parseFloat(priceChange) >= 0 ? '+' : ''}{priceChange}%
              </p>
            </div>
            <div>
              <p className="text-dark-400 text-xs mb-1">Confidence</p>
              <p className="text-primary-400 font-semibold text-lg">{Math.floor(75 + Math.random() * 15)}%</p>
            </div>
          </div>
        </div>

        {/* Predictions Table */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Stock Predictions</h2>
          <div className="space-y-4">
            {predictions.map((pred, idx) => (
              <div key={idx} className="bg-dark-700/30 rounded-xl p-5 hover:bg-dark-700/50 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      pred.direction === 'up' ? 'bg-green-500/10' : 'bg-red-500/10'
                    }`}>
                      <TrendingUp className={`w-6 h-6 ${
                        pred.direction === 'up' ? 'text-green-400' : 'text-red-400 rotate-180'
                      }`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{pred.symbol}</h3>
                      <p className="text-sm text-dark-400">{pred.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs text-dark-400 mb-1">Current</p>
                      <p className="text-lg font-semibold text-white">${pred.current.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-dark-400 mb-1">Predicted (7d)</p>
                      <p className={`text-lg font-semibold ${
                        pred.direction === 'up' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        ${pred.predicted.toFixed(2)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-dark-400 mb-1">Confidence</p>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-dark-600 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary-500"
                            style={{ width: `${pred.confidence}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-primary-400">{pred.confidence}%</span>
                      </div>
                    </div>
                    <div>
                      <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                        pred.recommendation === 'Strong Buy' ? 'bg-green-500/10 text-green-400' :
                        pred.recommendation === 'Buy' ? 'bg-primary-500/10 text-primary-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {pred.recommendation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="card p-5 bg-yellow-500/5 border-yellow-500/20">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5" />
            <div>
              <h3 className="text-yellow-400 font-semibold mb-1">Investment Disclaimer</h3>
              <p className="text-dark-300 text-sm">
                These predictions are generated by AI models and should not be considered as financial advice. 
                Always do your own research and consult with a financial advisor before making investment decisions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Predictions
