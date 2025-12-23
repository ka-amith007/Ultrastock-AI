import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useState } from 'react'

/**
 * MarketOverview Component
 * Interactive chart showing market trends
 */
function MarketOverview() {
  const [timeframe, setTimeframe] = useState('1D')

  // Sample chart data
  const data = [
    { time: '9:30', price: 4750, volume: 120 },
    { time: '10:00', price: 4765, volume: 145 },
    { time: '10:30', price: 4758, volume: 132 },
    { time: '11:00', price: 4772, volume: 158 },
    { time: '11:30', price: 4768, volume: 141 },
    { time: '12:00', price: 4775, volume: 138 },
    { time: '12:30', price: 4780, volume: 152 },
    { time: '1:00', price: 4778, volume: 147 },
    { time: '1:30', price: 4783, volume: 165 },
    { time: '2:00', price: 4790, volume: 172 },
    { time: '2:30', price: 4785, volume: 158 },
    { time: '3:00', price: 4792, volume: 168 }
  ]

  const timeframes = ['1D', '1W', '1M', '3M', '1Y', 'ALL']

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-800 border border-dark-700 rounded-lg p-3 shadow-xl">
          <p className="text-dark-400 text-xs mb-1">{payload[0].payload.time}</p>
          <p className="text-white font-semibold">${payload[0].value.toFixed(2)}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white mb-1">Market Overview</h2>
          <p className="text-dark-400 text-sm">S&P 500 Index</p>
        </div>
        
        {/* Timeframe Selector */}
        <div className="flex gap-1 bg-dark-700 p-1 rounded-lg">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                timeframe === tf
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'text-dark-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              style={{ fontSize: '12px' }}
              tickLine={false}
            />
            <YAxis 
              stroke="#64748b" 
              style={{ fontSize: '12px' }}
              tickLine={false}
              domain={['dataMin - 10', 'dataMax + 10']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#0ea5e9" 
              strokeWidth={2}
              fill="url(#colorPrice)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-dark-700">
        <div>
          <p className="text-dark-400 text-xs mb-1">Open</p>
          <p className="text-white font-semibold">4,750.32</p>
        </div>
        <div>
          <p className="text-dark-400 text-xs mb-1">High</p>
          <p className="text-white font-semibold">4,792.45</p>
        </div>
        <div>
          <p className="text-dark-400 text-xs mb-1">Low</p>
          <p className="text-white font-semibold">4,748.12</p>
        </div>
        <div>
          <p className="text-dark-400 text-xs mb-1">Volume</p>
          <p className="text-white font-semibold">1.2B</p>
        </div>
      </div>
    </div>
  )
}

export default MarketOverview
