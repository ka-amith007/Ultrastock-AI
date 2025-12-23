import { useState, useEffect } from 'react'
import { Bell, User, X, ExternalLink, TrendingUp } from 'lucide-react'
import { getCurrentUser } from '../utils/auth'
import { useStock } from '../context/StockContext'

// Stock news database - moved outside component to prevent recreation
const STOCK_NEWS = {
  'AAPL': [
    { id: 1, title: 'Apple Unveils New AI-Powered Features in iOS 19', time: '2 hours ago', source: 'TechCrunch', sentiment: 'positive' },
    { id: 2, title: 'iPhone Sales Beat Expectations in Q4 2025', time: '5 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'Apple Stock Rises on Vision Pro 2 Launch Rumors', time: '1 day ago', source: 'CNBC', sentiment: 'positive' }
  ],
  'MSFT': [
    { id: 1, title: 'Microsoft Azure AI Revenue Surges 75% Year-Over-Year', time: '1 hour ago', source: 'Reuters', sentiment: 'positive' },
    { id: 2, title: 'GitHub Copilot Reaches 10 Million Users Milestone', time: '4 hours ago', source: 'The Verge', sentiment: 'positive' },
    { id: 3, title: 'Microsoft Gaming Division Reports Record Profits', time: '8 hours ago', source: 'WSJ', sentiment: 'positive' }
  ],
  'GOOGL': [
    { id: 1, title: 'Google Gemini 2.0 Outperforms GPT-5 in Benchmarks', time: '3 hours ago', source: 'VentureBeat', sentiment: 'positive' },
    { id: 2, title: 'YouTube Ad Revenue Exceeds $50B in 2025', time: '6 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'Google Cloud Gains Market Share Against AWS', time: '12 hours ago', source: 'Forbes', sentiment: 'positive' }
  ],
  'META': [
    { id: 1, title: 'Meta AI Assistant Now Has 500M Monthly Users', time: '2 hours ago', source: 'TechCrunch', sentiment: 'positive' },
    { id: 2, title: 'Instagram Reels Revenue Doubles in Q4', time: '7 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'Meta Quest 4 Pre-Orders Exceed Expectations', time: '1 day ago', source: 'The Verge', sentiment: 'positive' }
  ],
  'NVDA': [
    { id: 1, title: 'NVIDIA Announces Next-Gen Blackwell GPUs', time: '1 hour ago', source: 'AnandTech', sentiment: 'positive' },
    { id: 2, title: 'AI Chip Demand Pushes NVIDIA Stock to New Highs', time: '5 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'NVIDIA Partners with Major Auto Makers for AI', time: '10 hours ago', source: 'Reuters', sentiment: 'positive' }
  ],
  'TSLA': [
    { id: 1, title: 'Tesla Cybertruck Sales Exceed 200K Units', time: '3 hours ago', source: 'Electrek', sentiment: 'positive' },
    { id: 2, title: 'Full Self-Driving Beta Shows 90% Improvement', time: '6 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'Tesla Energy Division Revenue Grows 120%', time: '9 hours ago', source: 'Bloomberg', sentiment: 'positive' }
  ],
  'AMZN': [
    { id: 1, title: 'Amazon Prime Reaches 300 Million Subscribers', time: '2 hours ago', source: 'The Verge', sentiment: 'positive' },
    { id: 2, title: 'AWS Announces Revolutionary Quantum Computing Service', time: '7 hours ago', source: 'TechCrunch', sentiment: 'positive' },
    { id: 3, title: 'Amazon Drone Delivery Expands to 50 More Cities', time: '1 day ago', source: 'CNBC', sentiment: 'positive' }
  ],
  'NFLX': [
    { id: 1, title: 'Netflix Adds 15M Subscribers in Q4 2025', time: '4 hours ago', source: 'Variety', sentiment: 'positive' },
    { id: 2, title: 'New Ad-Tier Generates $2B in Revenue', time: '8 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'Netflix Gaming Platform Hits 50M Users', time: '1 day ago', source: 'TechCrunch', sentiment: 'positive' }
  ],
  'AMD': [
    { id: 1, title: 'AMD Ryzen 9000 Series Breaks Performance Records', time: '2 hours ago', source: 'Tom\'s Hardware', sentiment: 'positive' },
    { id: 2, title: 'AMD Gains Data Center Market Share from Intel', time: '6 hours ago', source: 'Reuters', sentiment: 'positive' },
    { id: 3, title: 'AMD-Xilinx Integration Shows Strong Results', time: '10 hours ago', source: 'Forbes', sentiment: 'positive' }
  ],
  'INTC': [
    { id: 1, title: 'Intel Unveils Breakthrough 1nm Chip Technology', time: '3 hours ago', source: 'AnandTech', sentiment: 'positive' },
    { id: 2, title: 'Intel Foundry Services Secures Major Contracts', time: '7 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'Intel Arc GPUs Gain Gaming Market Traction', time: '12 hours ago', source: 'PC Gamer', sentiment: 'positive' }
  ],
  'JPM': [
    { id: 1, title: 'JPMorgan Reports Record Q4 Profits of $15B', time: '2 hours ago', source: 'WSJ', sentiment: 'positive' },
    { id: 2, title: 'JPM Digital Banking Platform Reaches 100M Users', time: '5 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'JPMorgan AI Trading System Beats Benchmarks', time: '1 day ago', source: 'Reuters', sentiment: 'positive' }
  ],
  'BAC': [
    { id: 1, title: 'Bank of America Mobile Banking Hits Record Usage', time: '3 hours ago', source: 'American Banker', sentiment: 'positive' },
    { id: 2, title: 'BofA Investment Banking Revenue Jumps 40%', time: '7 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'Bank of America Expands AI-Powered Erica Assistant', time: '10 hours ago', source: 'CNBC', sentiment: 'positive' }
  ],
  'WMT': [
    { id: 1, title: 'Walmart E-Commerce Sales Surge 35% in Q4', time: '2 hours ago', source: 'Retail Dive', sentiment: 'positive' },
    { id: 2, title: 'Walmart+ Membership Passes 50 Million Mark', time: '6 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'Walmart AI Inventory System Saves $2B Annually', time: '1 day ago', source: 'Forbes', sentiment: 'positive' }
  ],
  'KO': [
    { id: 1, title: 'Coca-Cola Launches AI-Designed Flavor Line', time: '4 hours ago', source: 'Food Dive', sentiment: 'positive' },
    { id: 2, title: 'Coca-Cola Zero Sales Up 25% Year-Over-Year', time: '8 hours ago', source: 'Bloomberg', sentiment: 'positive' },
    { id: 3, title: 'Coca-Cola Sustainability Goals Ahead of Schedule', time: '1 day ago', source: 'Reuters', sentiment: 'positive' }
  ],
  'PEP': [
    { id: 1, title: 'PepsiCo Snacks Division Posts Record Growth', time: '3 hours ago', source: 'Food Navigator', sentiment: 'positive' },
    { id: 2, title: 'Pepsi Zero Sugar Gains Market Share', time: '7 hours ago', source: 'CNBC', sentiment: 'positive' },
    { id: 3, title: 'PepsiCo Announces Major Plant-Based Expansion', time: '12 hours ago', source: 'Bloomberg', sentiment: 'positive' }
  ]
}

const STOCK_NAMES = {
  'AAPL': 'Apple Inc.',
  'MSFT': 'Microsoft Corp.',
  'GOOGL': 'Alphabet Inc.',
  'META': 'Meta Platforms Inc.',
  'NVDA': 'NVIDIA Corp.',
  'TSLA': 'Tesla Inc.',
  'AMZN': 'Amazon.com Inc.',
  'NFLX': 'Netflix Inc.',
  'AMD': 'Advanced Micro Devices Inc.',
  'INTC': 'Intel Corporation',
  'JPM': 'JPMorgan Chase & Co.',
  'BAC': 'Bank of America Corp.',
  'WMT': 'Walmart Inc.',
  'KO': 'Coca-Cola Co.',
  'PEP': 'PepsiCo Inc.'
}

/**
 * Header Component
 * Top navigation bar with user profile and stock news notifications
 */
function Header() {
  const currentUser = getCurrentUser()
  const { selectedStock } = useStock()
  const [showNotifications, setShowNotifications] = useState(false)

  // Get current stock news
  const currentNews = STOCK_NEWS[selectedStock] || []
  const currentStockName = STOCK_NAMES[selectedStock] || selectedStock

  // Debug - force re-render on stock change
  useEffect(() => {
    console.log('🔔 Header Update - Stock:', selectedStock, 'News:', currentNews.length)
  }, [selectedStock, currentNews.length])

  console.log('Header Render - Current Stock:', selectedStock, 'News Items:', currentNews.length)

  return (
    <header className="sticky top-0 z-30 h-16 bg-dark-800/80 backdrop-blur-xl border-b border-dark-700 px-6">
      <div className="h-full flex items-center justify-between">
        {/* Left Section - App Title */}
        <div>
          <h2 className="text-lg font-semibold text-white">UltraStock AI</h2>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-dark-400 hover:text-white hover:bg-dark-700 rounded-lg transition-all"
            >
              <Bell className="w-5 h-5" />
              {currentNews.length > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-semibold">
                  {currentNews.length}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-96 bg-dark-800 border border-dark-700 rounded-lg shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-dark-700">
                  <div>
                    <h3 className="text-white font-semibold">Latest News</h3>
                    <p className="text-dark-400 text-xs mt-0.5">{selectedStock} - {currentStockName}</p>
                  </div>
                  <button 
                    onClick={() => setShowNotifications(false)}
                    className="text-dark-400 hover:text-white transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* News List */}
                <div className="max-h-96 overflow-y-auto">
                  {currentNews.length > 0 ? (
                    currentNews.map((news) => (
                      <div 
                        key={news.id}
                        className="p-4 border-b border-dark-700 hover:bg-dark-700/50 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            news.sentiment === 'positive' ? 'bg-green-500/10 text-green-400' :
                            news.sentiment === 'negative' ? 'bg-red-500/10 text-red-400' :
                            'bg-blue-500/10 text-blue-400'
                          }`}>
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white text-sm font-medium mb-1 group-hover:text-primary-400 transition-colors">
                              {news.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-dark-400">
                              <span>{news.source}</span>
                              <span>•</span>
                              <span>{news.time}</span>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-dark-500 group-hover:text-primary-400 transition-colors opacity-0 group-hover:opacity-100" />
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-8 text-center text-dark-400">
                      <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>No news available for {selectedStock}</p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                {currentNews.length > 0 && (
                  <div className="p-3 bg-dark-900 border-t border-dark-700">
                    <button className="w-full text-center text-primary-400 text-sm font-medium hover:text-primary-300 transition-colors">
                      View All {selectedStock} News →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-dark-700">
            <div className="text-right">
              <p className="text-sm font-medium text-white">
                {currentUser ? currentUser.fullName : 'Guest User'}
              </p>
              <p className="text-xs text-dark-400">
                {currentUser ? currentUser.email : 'Not logged in'}
              </p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
