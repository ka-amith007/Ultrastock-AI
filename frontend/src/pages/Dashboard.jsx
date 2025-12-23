import { useState } from 'react'
import Layout from '../components/Layout'
import StockCard from '../components/StockCard'
import StockDetailsModal from '../components/StockDetailsModal'
import { TrendingUp, TrendingDown, DollarSign, Activity, Search, X, BarChart3, PieChart, Sparkles } from 'lucide-react'
import { useStock } from '../context/StockContext'

/**
 * Dashboard Page Component
 * Main dashboard with stock overview and market data
 */
function Dashboard({ onLogout }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedStock, setSelectedStock] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const { setSelectedStock: setGlobalStock } = useStock()

  // Comprehensive stock database for search
  const stockDatabase = [
    // Technology
    { symbol: 'AAPL', name: 'Apple Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'MSFT', name: 'Microsoft Corporation', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'META', name: 'Meta Platforms Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'TSLA', name: 'Tesla Inc.', sector: 'Automotive', exchange: 'NASDAQ' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'NFLX', name: 'Netflix Inc.', sector: 'Entertainment', exchange: 'NASDAQ' },
    { symbol: 'AMD', name: 'Advanced Micro Devices Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'INTC', name: 'Intel Corporation', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'CRM', name: 'Salesforce Inc.', sector: 'Technology', exchange: 'NYSE' },
    { symbol: 'ORCL', name: 'Oracle Corporation', sector: 'Technology', exchange: 'NYSE' },
    { symbol: 'ADBE', name: 'Adobe Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'CSCO', name: 'Cisco Systems Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    { symbol: 'AVGO', name: 'Broadcom Inc.', sector: 'Technology', exchange: 'NASDAQ' },
    // Finance
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'BAC', name: 'Bank of America Corp.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'WFC', name: 'Wells Fargo & Co.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'GS', name: 'Goldman Sachs Group Inc.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'MS', name: 'Morgan Stanley', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'V', name: 'Visa Inc.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'MA', name: 'Mastercard Inc.', sector: 'Finance', exchange: 'NYSE' },
    { symbol: 'BRK.B', name: 'Berkshire Hathaway Inc.', sector: 'Finance', exchange: 'NYSE' },
    // Healthcare
    { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'Healthcare', exchange: 'NYSE' },
    { symbol: 'UNH', name: 'UnitedHealth Group Inc.', sector: 'Healthcare', exchange: 'NYSE' },
    { symbol: 'PFE', name: 'Pfizer Inc.', sector: 'Healthcare', exchange: 'NYSE' },
    { symbol: 'ABBV', name: 'AbbVie Inc.', sector: 'Healthcare', exchange: 'NYSE' },
    { symbol: 'TMO', name: 'Thermo Fisher Scientific Inc.', sector: 'Healthcare', exchange: 'NYSE' },
    { symbol: 'MRK', name: 'Merck & Co. Inc.', sector: 'Healthcare', exchange: 'NYSE' },
    // Consumer
    { symbol: 'WMT', name: 'Walmart Inc.', sector: 'Retail', exchange: 'NYSE' },
    { symbol: 'HD', name: 'Home Depot Inc.', sector: 'Retail', exchange: 'NYSE' },
    { symbol: 'PG', name: 'Procter & Gamble Co.', sector: 'Consumer Goods', exchange: 'NYSE' },
    { symbol: 'KO', name: 'Coca-Cola Co.', sector: 'Beverages', exchange: 'NYSE' },
    { symbol: 'PEP', name: 'PepsiCo Inc.', sector: 'Beverages', exchange: 'NASDAQ' },
    { symbol: 'COST', name: 'Costco Wholesale Corp.', sector: 'Retail', exchange: 'NASDAQ' },
    { symbol: 'NKE', name: 'Nike Inc.', sector: 'Apparel', exchange: 'NYSE' },
    { symbol: 'MCD', name: 'McDonald\'s Corp.', sector: 'Restaurants', exchange: 'NYSE' },
    { symbol: 'SBUX', name: 'Starbucks Corp.', sector: 'Restaurants', exchange: 'NASDAQ' },
    // Energy
    { symbol: 'XOM', name: 'Exxon Mobil Corp.', sector: 'Energy', exchange: 'NYSE' },
    { symbol: 'CVX', name: 'Chevron Corp.', sector: 'Energy', exchange: 'NYSE' },
    { symbol: 'COP', name: 'ConocoPhillips', sector: 'Energy', exchange: 'NYSE' },
  ]

  // Handle search input
  const handleSearch = (query) => {
    setSearchQuery(query)
    
    if (query.trim().length < 1) {
      setSearchResults([])
      return
    }

    // Search logic
    const results = stockDatabase.filter(stock => 
      stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
      stock.name.toLowerCase().includes(query.toLowerCase()) ||
      stock.sector.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 8) // Limit to 8 results

    setSearchResults(results)
  }

  // Clear search
  const clearSearch = () => {
    setSearchQuery('')
    setSearchResults([])
  }

  // Handle stock selection from search
  const handleStockSelect = (stockInfo) => {
    // Generate detailed stock data
    const basePrice = 100 + Math.random() * 400
    const change = (Math.random() - 0.5) * 10
    const changePercent = (change / basePrice) * 100

    const detailedStock = {
      ...stockInfo,
      currentPrice: basePrice,
      change: change,
      changePercent: changePercent,
      open: basePrice * (1 + (Math.random() - 0.5) * 0.02),
      high: basePrice * (1 + Math.random() * 0.03),
      low: basePrice * (1 - Math.random() * 0.03),
      volume: `${(Math.random() * 100 + 10).toFixed(1)}M`,
      avgVolume: `${(Math.random() * 100 + 10).toFixed(1)}M`,
      marketCap: `$${(Math.random() * 1000 + 100).toFixed(1)}B`,
      peRatio: (15 + Math.random() * 20).toFixed(2),
      eps: (basePrice / (15 + Math.random() * 20)).toFixed(2),
      dividend: (Math.random() * 3).toFixed(2) + '%',
      high52w: basePrice * 1.25,
      low52w: basePrice * 0.75,
    }

    setSelectedStock(detailedStock)
    setGlobalStock(stockInfo.symbol) // Update global context
    clearSearch()
  }

  return (
    <Layout onLogout={onLogout}>
      <div className="space-y-8">
        {/* Hero Section with Search */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 p-8 md:p-12">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white">Stock Market Intelligence</h1>
                <p className="text-primary-100 mt-1">Search and analyze stocks with AI-powered insights</p>
              </div>
            </div>

            {/* Search Bar - Premium Design */}
            <div className="relative mt-8 max-w-3xl">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-6 h-6 text-primary-300" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search stocks by name, symbol, or sector (e.g., AAPL, Apple, Technology)..."
                  className="w-full pl-16 pr-14 py-5 bg-white/95 backdrop-blur-xl border-2 border-white/20 rounded-2xl text-dark-900 placeholder-dark-400 text-lg font-medium focus:outline-none focus:ring-4 focus:ring-white/30 focus:border-white shadow-2xl transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-5 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-dark-200 hover:bg-dark-300 rounded-xl flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-dark-600" />
                  </button>
                )}
              </div>

              {/* Search Results Dropdown - Enhanced */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto border border-dark-200">
                  {searchResults.map((stock, index) => (
                    <button
                      key={index}
                      onClick={() => handleStockSelect(stock)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary-50 transition-all border-b border-dark-100 last:border-0 group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                          <span className="text-white font-bold text-lg">{stock.symbol.substring(0, 2)}</span>
                        </div>
                        <div className="text-left">
                          <p className="text-dark-900 font-bold text-lg group-hover:text-primary-600 transition-colors">{stock.symbol}</p>
                          <p className="text-dark-500 text-sm">{stock.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-3 py-1.5 bg-primary-100 text-primary-700 rounded-lg font-medium">
                          {stock.sector}
                        </span>
                        <span className="text-xs px-2 py-1 bg-dark-100 text-dark-500 rounded font-medium">
                          {stock.exchange}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-white" />
                  <p className="text-primary-100 text-sm font-medium">Total Stocks</p>
                </div>
                <p className="text-2xl font-bold text-white">40+</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <PieChart className="w-4 h-4 text-white" />
                  <p className="text-primary-100 text-sm font-medium">Sectors</p>
                </div>
                <p className="text-2xl font-bold text-white">6</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-white" />
                  <p className="text-primary-100 text-sm font-medium">Exchanges</p>
                </div>
                <p className="text-2xl font-bold text-white">NYSE, NASDAQ</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl p-4 border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-white" />
                  <p className="text-primary-100 text-sm font-medium">AI Powered</p>
                </div>
                <p className="text-2xl font-bold text-white">Real-time</p>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Stocks Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">Popular Stocks</h2>
              <p className="text-dark-400">Click on any stock to view detailed analysis</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[
              { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change: 2.34, changePercent: 1.33, sector: 'Technology' },
              { symbol: 'MSFT', name: 'Microsoft Corp.', price: 412.45, change: 5.23, changePercent: 1.28, sector: 'Technology' },
              { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.68, change: -0.85, changePercent: -0.59, sector: 'Technology' },
              { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.28, change: 12.45, changePercent: 1.44, sector: 'Technology' },
              { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.18, change: -3.47, changePercent: -1.41, sector: 'Automotive' },
              { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.35, change: 1.92, changePercent: 1.09, sector: 'Technology' },
              { symbol: 'META', name: 'Meta Platforms Inc.', price: 325.50, change: 4.20, changePercent: 1.31, sector: 'Technology' },
              { symbol: 'JPM', name: 'JPMorgan Chase & Co.', price: 152.80, change: 1.15, changePercent: 0.76, sector: 'Finance' }
            ].map((stock, index) => (
              <button
                key={index}
                onClick={() => handleStockSelect(stockDatabase.find(s => s.symbol === stock.symbol))}
                className="card p-5 hover:border-primary-600/50 transition-all duration-300 text-left group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
                      <span className="text-white font-bold">{stock.symbol.substring(0, 2)}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">
                        {stock.symbol}
                      </h3>
                      <p className="text-xs text-dark-400">{stock.sector}</p>
                    </div>
                  </div>
                  {stock.change > 0 ? (
                    <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 text-red-400" />
                    </div>
                  )}
                </div>
                <p className="text-sm text-dark-500 mb-2">{stock.name}</p>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold text-white">${stock.price.toFixed(2)}</p>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${stock.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)}
                    </p>
                    <p className={`text-xs ${stock.change > 0 ? 'text-green-400/70' : 'text-red-400/70'}`}>
                      ({stock.change > 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Market Sectors */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Explore by Sector</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Technology', icon: '💻', color: 'from-blue-500 to-blue-700', count: 15 },
              { name: 'Finance', icon: '💰', color: 'from-green-500 to-green-700', count: 8 },
              { name: 'Healthcare', icon: '🏥', color: 'from-red-500 to-red-700', count: 6 },
              { name: 'Consumer', icon: '🛒', color: 'from-purple-500 to-purple-700', count: 9 },
              { name: 'Energy', icon: '⚡', color: 'from-yellow-500 to-yellow-700', count: 3 },
              { name: 'Automotive', icon: '🚗', color: 'from-orange-500 to-orange-700', count: 1 }
            ].map((sector, index) => (
              <button
                key={index}
                onClick={() => handleSearch(sector.name)}
                className="card p-6 hover:border-primary-600/50 transition-all duration-300 group"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${sector.color} rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 transition-transform shadow-lg`}>
                  {sector.icon}
                </div>
                <h3 className="text-white font-semibold text-center mb-1 group-hover:text-primary-400 transition-colors">
                  {sector.name}
                </h3>
                <p className="text-dark-400 text-sm text-center">{sector.count} stocks</p>
              </button>
            ))}
          </div>
        </div>

        {/* Empty state or search results will appear here */}
      </div>

      {/* Stock Details Modal */}
      {selectedStock && (
        <StockDetailsModal
          stock={selectedStock}
          onClose={() => setSelectedStock(null)}
        />
      )}
    </Layout>
  )
}

export default Dashboard
