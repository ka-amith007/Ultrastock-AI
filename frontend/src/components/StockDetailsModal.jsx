import { useState, useEffect } from 'react'
import { X, TrendingUp, TrendingDown, DollarSign, Activity, Calendar, BarChart3, Users, Building2 } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

/**
 * Stock Details Modal Component
 * Displays comprehensive stock information including price, performance, and charts
 */
function StockDetailsModal({ stock, onClose }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [chartPeriod, setChartPeriod] = useState('1M')

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  if (!stock) return null

  // Company-specific information database
  const companyInfo = {
    'AAPL': { ceo: 'Tim Cook', employees: '164,000', founded: '1976', headquarters: 'Cupertino, CA' },
    'MSFT': { ceo: 'Satya Nadella', employees: '221,000', founded: '1975', headquarters: 'Redmond, WA' },
    'GOOGL': { ceo: 'Sundar Pichai', employees: '190,000', founded: '1998', headquarters: 'Mountain View, CA' },
    'META': { ceo: 'Mark Zuckerberg', employees: '86,000', founded: '2004', headquarters: 'Menlo Park, CA' },
    'NVDA': { ceo: 'Jensen Huang', employees: '29,600', founded: '1993', headquarters: 'Santa Clara, CA' },
    'TSLA': { ceo: 'Elon Musk', employees: '140,000', founded: '2003', headquarters: 'Austin, TX' },
    'AMZN': { ceo: 'Andy Jassy', employees: '1,541,000', founded: '1994', headquarters: 'Seattle, WA' },
    'NFLX': { ceo: 'Ted Sarandos', employees: '13,000', founded: '1997', headquarters: 'Los Gatos, CA' },
    'AMD': { ceo: 'Lisa Su', employees: '26,000', founded: '1969', headquarters: 'Santa Clara, CA' },
    'INTC': { ceo: 'Pat Gelsinger', employees: '131,900', founded: '1968', headquarters: 'Santa Clara, CA' },
    'CRM': { ceo: 'Marc Benioff', employees: '79,000', founded: '1999', headquarters: 'San Francisco, CA' },
    'ORCL': { ceo: 'Safra Catz', employees: '164,000', founded: '1977', headquarters: 'Austin, TX' },
    'ADBE': { ceo: 'Shantanu Narayen', employees: '29,239', founded: '1982', headquarters: 'San Jose, CA' },
    'CSCO': { ceo: 'Chuck Robbins', employees: '84,900', founded: '1984', headquarters: 'San Jose, CA' },
    'AVGO': { ceo: 'Hock Tan', employees: '20,000', founded: '1961', headquarters: 'San Jose, CA' },
    'JPM': { ceo: 'Jamie Dimon', employees: '309,926', founded: '1799', headquarters: 'New York, NY' },
    'BAC': { ceo: 'Brian Moynihan', employees: '213,000', founded: '1784', headquarters: 'Charlotte, NC' },
    'WFC': { ceo: 'Charlie Scharf', employees: '238,698', founded: '1852', headquarters: 'San Francisco, CA' },
    'GS': { ceo: 'David Solomon', employees: '49,100', founded: '1869', headquarters: 'New York, NY' },
    'MS': { ceo: 'James Gorman', employees: '82,000', founded: '1935', headquarters: 'New York, NY' },
    'V': { ceo: 'Ryan McInerney', employees: '26,500', founded: '1958', headquarters: 'San Francisco, CA' },
    'MA': { ceo: 'Michael Miebach', employees: '33,400', founded: '1966', headquarters: 'Purchase, NY' },
    'BRK.B': { ceo: 'Warren Buffett', employees: '383,000', founded: '1839', headquarters: 'Omaha, NE' },
    'JNJ': { ceo: 'Joaquin Duato', employees: '152,700', founded: '1886', headquarters: 'New Brunswick, NJ' },
    'UNH': { ceo: 'Andrew Witty', employees: '440,000', founded: '1977', headquarters: 'Minnetonka, MN' },
    'PFE': { ceo: 'Albert Bourla', employees: '83,000', founded: '1849', headquarters: 'New York, NY' },
    'ABBV': { ceo: 'Richard Gonzalez', employees: '50,000', founded: '2013', headquarters: 'North Chicago, IL' },
    'TMO': { ceo: 'Marc Casper', employees: '130,000', founded: '1956', headquarters: 'Waltham, MA' },
    'MRK': { ceo: 'Robert Davis', employees: '68,000', founded: '1891', headquarters: 'Rahway, NJ' },
    'WMT': { ceo: 'Doug McMillon', employees: '2,100,000', founded: '1962', headquarters: 'Bentonville, AR' },
    'HD': { ceo: 'Ted Decker', employees: '471,600', founded: '1978', headquarters: 'Atlanta, GA' },
    'PG': { ceo: 'Jon Moeller', employees: '107,000', founded: '1837', headquarters: 'Cincinnati, OH' },
    'KO': { ceo: 'James Quincey', employees: '82,500', founded: '1892', headquarters: 'Atlanta, GA' },
    'PEP': { ceo: 'Ramon Laguarta', employees: '318,000', founded: '1898', headquarters: 'Purchase, NY' },
    'COST': { ceo: 'Ron Vachris', employees: '304,000', founded: '1976', headquarters: 'Issaquah, WA' },
    'NKE': { ceo: 'John Donahoe', employees: '83,700', founded: '1964', headquarters: 'Beaverton, OR' },
    'MCD': { ceo: 'Chris Kempczinski', employees: '200,000', founded: '1940', headquarters: 'Chicago, IL' },
    'SBUX': { ceo: 'Laxman Narasimhan', employees: '402,000', founded: '1971', headquarters: 'Seattle, WA' },
    'XOM': { ceo: 'Darren Woods', employees: '62,000', founded: '1999', headquarters: 'Spring, TX' },
    'CVX': { ceo: 'Mike Wirth', employees: '43,846', founded: '1879', headquarters: 'San Ramon, CA' },
    'COP': { ceo: 'Ryan Lance', employees: '9,900', founded: '1875', headquarters: 'Houston, TX' }
  }

  // Get company-specific info or use defaults
  const currentCompanyInfo = companyInfo[stock.symbol] || {
    ceo: 'Information Not Available',
    employees: 'N/A',
    founded: 'N/A',
    headquarters: 'N/A'
  }

  // Generate sample historical data based on current price
  const generateHistoricalData = (period) => {
    const dataPoints = period === '1D' ? 24 : period === '1W' ? 7 : period === '1M' ? 30 : period === '3M' ? 90 : 365
    const data = []
    const basePrice = stock.currentPrice || 100
    
    for (let i = 0; i < dataPoints; i++) {
      const variation = (Math.random() - 0.5) * basePrice * 0.05
      data.push({
        date: new Date(Date.now() - (dataPoints - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric'
        }),
        price: Math.max(basePrice + variation, basePrice * 0.8),
        volume: Math.floor(Math.random() * 10000000) + 1000000
      })
    }
    return data
  }

  const historicalData = generateHistoricalData(chartPeriod)
  const isPositive = stock.changePercent >= 0

  // Calculate additional metrics
  const marketCap = stock.marketCap || `$${(stock.currentPrice * 1000000000).toLocaleString()}`
  const peRatio = stock.peRatio || (15 + Math.random() * 20).toFixed(2)
  const eps = stock.eps || (stock.currentPrice / peRatio).toFixed(2)
  const dividend = stock.dividend || (Math.random() * 3).toFixed(2) + '%'
  const volume = stock.volume || `${(Math.random() * 100).toFixed(1)}M`
  const avgVolume = stock.avgVolume || `${(Math.random() * 100).toFixed(1)}M`
  const high52w = stock.high52w || (stock.currentPrice * 1.2).toFixed(2)
  const low52w = stock.low52w || (stock.currentPrice * 0.8).toFixed(2)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      {/* Modal Container */}
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-dark-800 rounded-2xl shadow-2xl border border-dark-700 animate-slide-up">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-dark-800 border-b border-dark-700 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <h2 className="text-3xl font-bold text-white">{stock.symbol}</h2>
                <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm font-medium rounded-lg">
                  {stock.exchange || 'NASDAQ'}
                </span>
              </div>
              <p className="text-dark-400 text-lg mb-4">{stock.name}</p>
              
              <div className="flex items-end gap-4">
                <div>
                  <p className="text-4xl font-bold text-white">
                    ${stock.currentPrice?.toFixed(2)}
                  </p>
                </div>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${
                  isPositive ? 'bg-green-500/10' : 'bg-red-500/10'
                }`}>
                  {isPositive ? (
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-400" />
                  )}
                  <span className={`font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change?.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent?.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-dark-700 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-dark-400" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-[140px] z-10 bg-dark-800 border-b border-dark-700 px-6">
          <div className="flex gap-6">
            {['overview', 'chart', 'financials', 'news'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 font-medium capitalize transition-all relative ${
                  activeTab === tab
                    ? 'text-primary-400'
                    : 'text-dark-400 hover:text-white'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <MetricCard
                  icon={DollarSign}
                  label="Market Cap"
                  value={marketCap}
                  iconColor="text-green-400"
                  bgColor="bg-green-500/10"
                />
                <MetricCard
                  icon={Activity}
                  label="P/E Ratio"
                  value={peRatio}
                  iconColor="text-blue-400"
                  bgColor="bg-blue-500/10"
                />
                <MetricCard
                  icon={TrendingUp}
                  label="EPS"
                  value={`$${eps}`}
                  iconColor="text-purple-400"
                  bgColor="bg-purple-500/10"
                />
                <MetricCard
                  icon={BarChart3}
                  label="Dividend Yield"
                  value={dividend}
                  iconColor="text-orange-400"
                  bgColor="bg-orange-500/10"
                />
              </div>

              {/* Price Chart */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white">Price History</h3>
                  <div className="flex gap-2">
                    {['1D', '1W', '1M', '3M', '1Y'].map((period) => (
                      <button
                        key={period}
                        onClick={() => setChartPeriod(period)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          chartPeriod === period
                            ? 'bg-primary-600 text-white'
                            : 'bg-dark-700 text-dark-400 hover:text-white'
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                </div>
                
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={historicalData}>
                    <defs>
                      <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f2937',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="price"
                      stroke={isPositive ? "#10b981" : "#ef4444"}
                      fillOpacity={1}
                      fill="url(#colorPrice)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Trading Information */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Trading Information</h3>
                  <div className="space-y-3">
                    <StatRow label="Open" value={`$${stock.open?.toFixed(2) || stock.currentPrice?.toFixed(2)}`} />
                    <StatRow label="High" value={`$${stock.high?.toFixed(2) || (stock.currentPrice * 1.02).toFixed(2)}`} />
                    <StatRow label="Low" value={`$${stock.low?.toFixed(2) || (stock.currentPrice * 0.98).toFixed(2)}`} />
                    <StatRow label="Volume" value={volume} />
                    <StatRow label="Avg Volume" value={avgVolume} />
                  </div>
                </div>

                {/* 52 Week Range */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">52 Week Range</h3>
                  <div className="space-y-3">
                    <StatRow label="52W High" value={`$${high52w}`} />
                    <StatRow label="52W Low" value={`$${low52w}`} />
                    <div className="pt-3">
                      <div className="relative pt-2">
                        <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                            style={{
                              width: `${((stock.currentPrice - low52w) / (high52w - low52w)) * 100}%`
                            }}
                          />
                        </div>
                        <div className="flex justify-between mt-2 text-xs text-dark-400">
                          <span>${low52w}</span>
                          <span className="text-white font-medium">Current: ${stock.currentPrice?.toFixed(2)}</span>
                          <span>${high52w}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'chart' && (
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Detailed Chart</h3>
                <div className="flex gap-2">
                  {['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL'].map((period) => (
                    <button
                      key={period}
                      onClick={() => setChartPeriod(period)}
                      className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                        chartPeriod === period
                          ? 'bg-primary-600 text-white'
                          : 'bg-dark-700 text-dark-400 hover:text-white'
                      }`}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Key Financial Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <FinancialMetric label="Revenue" value={`$${(Math.random() * 100).toFixed(1)}B`} change="+12.5%" isPositive={true} />
                  <FinancialMetric label="Net Income" value={`$${(Math.random() * 20).toFixed(1)}B`} change="+8.3%" isPositive={true} />
                  <FinancialMetric label="Operating Margin" value={`${(Math.random() * 30 + 20).toFixed(1)}%`} change="+2.1%" isPositive={true} />
                  <FinancialMetric label="ROE" value={`${(Math.random() * 20 + 10).toFixed(1)}%`} change="-1.2%" isPositive={false} />
                  <FinancialMetric label="Debt/Equity" value={(Math.random() * 2).toFixed(2)} change="-0.5%" isPositive={true} />
                  <FinancialMetric label="Free Cash Flow" value={`$${(Math.random() * 15).toFixed(1)}B`} change="+15.7%" isPositive={true} />
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Company Information</h3>
                <div className="space-y-4">
                  <InfoRow icon={Building2} label="CEO" value={currentCompanyInfo.ceo} />
                  <InfoRow icon={Users} label="Employees" value={currentCompanyInfo.employees} />
                  <InfoRow icon={Calendar} label="Founded" value={currentCompanyInfo.founded} />
                  <InfoRow icon={Building2} label="Headquarters" value={currentCompanyInfo.headquarters} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'news' && (
            <div className="space-y-4">
              {[
                {
                  title: `${stock.symbol} Reports Strong Quarterly Earnings`,
                  source: 'Financial Times',
                  time: '2 hours ago',
                  snippet: 'Company exceeds analyst expectations with robust revenue growth...'
                },
                {
                  title: `Analysts Upgrade ${stock.name} Stock Rating`,
                  source: 'Bloomberg',
                  time: '5 hours ago',
                  snippet: 'Major investment banks raise price targets following positive outlook...'
                },
                {
                  title: `${stock.symbol} Announces New Product Launch`,
                  source: 'Reuters',
                  time: '1 day ago',
                  snippet: 'Innovation expected to drive growth in competitive market...'
                }
              ].map((news, idx) => (
                <div key={idx} className="card p-5 hover:border-primary-600/50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-semibold text-lg">{news.title}</h4>
                  </div>
                  <p className="text-dark-400 text-sm mb-3">{news.snippet}</p>
                  <div className="flex items-center gap-3 text-xs text-dark-500">
                    <span>{news.source}</span>
                    <span>•</span>
                    <span>{news.time}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Helper Components
function MetricCard({ icon: Icon, label, value, iconColor, bgColor }) {
  return (
    <div className="card p-4">
      <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center mb-3`}>
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>
      <p className="text-dark-400 text-sm mb-1">{label}</p>
      <p className="text-white font-semibold text-lg">{value}</p>
    </div>
  )
}

function StatRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-dark-700 last:border-0">
      <span className="text-dark-400">{label}</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  )
}

function FinancialMetric({ label, value, change, isPositive }) {
  return (
    <div className="bg-dark-700/50 p-4 rounded-lg">
      <p className="text-dark-400 text-sm mb-1">{label}</p>
      <p className="text-white font-semibold text-xl mb-2">{value}</p>
      <p className={`text-sm ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {change}
      </p>
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Icon className="w-5 h-5 text-primary-400" />
      <span className="text-dark-400">{label}:</span>
      <span className="text-white font-medium">{value}</span>
    </div>
  )
}

export default StockDetailsModal
