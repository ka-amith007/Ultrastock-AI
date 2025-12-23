import Layout from '../components/Layout'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Activity, TrendingUp, BarChart3, PieChart as PieChartIcon } from 'lucide-react'

/**
 * Analytics Page Component
 * Detailed analytics and technical indicators
 */
function Analytics({ onLogout }) {
  // Sample data for different charts
  const performanceData = [
    { month: 'Jan', profit: 4500, loss: 2000 },
    { month: 'Feb', profit: 5200, loss: 1800 },
    { month: 'Mar', profit: 4800, loss: 2200 },
    { month: 'Apr', profit: 6100, loss: 1500 },
    { month: 'May', profit: 5500, loss: 1900 },
    { month: 'Jun', profit: 7200, loss: 1200 }
  ]

  const sectorData = [
    { name: 'Technology', value: 35, color: '#0ea5e9' },
    { name: 'Healthcare', value: 20, color: '#10b981' },
    { name: 'Finance', value: 18, color: '#f59e0b' },
    { name: 'Energy', value: 12, color: '#ef4444' },
    { name: 'Consumer', value: 15, color: '#8b5cf6' }
  ]

  const rsiData = [
    { time: '9:30', rsi: 45 },
    { time: '10:00', rsi: 52 },
    { time: '10:30', rsi: 58 },
    { time: '11:00', rsi: 63 },
    { time: '11:30', rsi: 55 },
    { time: '12:00', rsi: 48 },
    { time: '12:30', rsi: 42 },
    { time: '1:00', rsi: 38 },
    { time: '1:30', rsi: 45 },
    { time: '2:00', rsi: 52 }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark-800 border border-dark-700 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold">{payload[0].value}</p>
        </div>
      )
    }
    return null
  }

  return (
    <Layout onLogout={onLogout}>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
          <p className="text-dark-400">Comprehensive market analysis and technical indicators</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { title: 'Win Rate', value: '68.5%', icon: Activity, color: 'text-green-400' },
            { title: 'Avg. Return', value: '+12.3%', icon: TrendingUp, color: 'text-primary-400' },
            { title: 'Total Trades', value: '147', icon: BarChart3, color: 'text-purple-400' },
            { title: 'Portfolio Beta', value: '1.23', icon: Activity, color: 'text-blue-400' }
          ].map((metric, idx) => {
            const Icon = metric.icon
            return (
              <div key={idx} className="card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-dark-700 rounded-lg flex items-center justify-center">
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <h3 className="text-dark-400 text-sm">{metric.title}</h3>
                </div>
                <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
              </div>
            )
          })}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Performance Chart */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Monthly Performance</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="month" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="profit" fill="#10b981" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="loss" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sector Allocation */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Sector Allocation</h2>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sectorData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sectorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {sectorData.map((sector, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sector.color }}></div>
                  <span className="text-dark-300 text-sm">{sector.name}</span>
                  <span className="text-dark-400 text-sm ml-auto">{sector.value}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* RSI Indicator */}
          <div className="card p-6 xl:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white">Relative Strength Index (RSI)</h2>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full">Bullish</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rsiData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis dataKey="time" stroke="#64748b" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#64748b" style={{ fontSize: '12px' }} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  {/* Overbought/Oversold Lines */}
                  <Line y={70} stroke="#ef4444" strokeDasharray="5 5" dot={false} />
                  <Line y={30} stroke="#10b981" strokeDasharray="5 5" dot={false} />
                  <Line 
                    type="monotone" 
                    dataKey="rsi" 
                    stroke="#0ea5e9" 
                    strokeWidth={2}
                    dot={{ fill: '#0ea5e9', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-red-500"></div>
                <span className="text-dark-400">Overbought (70)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-green-500"></div>
                <span className="text-dark-400">Oversold (30)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Indicators Table */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Technical Indicators</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-700">
                  <th className="text-left py-3 px-4 text-dark-400 text-sm font-medium">Indicator</th>
                  <th className="text-left py-3 px-4 text-dark-400 text-sm font-medium">Value</th>
                  <th className="text-left py-3 px-4 text-dark-400 text-sm font-medium">Signal</th>
                  <th className="text-left py-3 px-4 text-dark-400 text-sm font-medium">Trend</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { indicator: 'SMA (50)', value: '4,765.32', signal: 'Buy', trend: 'Bullish' },
                  { indicator: 'SMA (200)', value: '4,680.45', signal: 'Buy', trend: 'Bullish' },
                  { indicator: 'RSI (14)', value: '52.34', signal: 'Neutral', trend: 'Neutral' },
                  { indicator: 'MACD', value: '12.45', signal: 'Buy', trend: 'Bullish' },
                  { indicator: 'Bollinger Bands', value: '4,792.15', signal: 'Hold', trend: 'Neutral' }
                ].map((item, idx) => (
                  <tr key={idx} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{item.indicator}</td>
                    <td className="py-3 px-4 text-dark-300">{item.value}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.signal === 'Buy' ? 'bg-green-500/10 text-green-400' :
                        item.signal === 'Sell' ? 'bg-red-500/10 text-red-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }`}>
                        {item.signal}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-dark-300">{item.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default Analytics
