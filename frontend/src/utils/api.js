import axios from 'axios'

/**
 * API Utility Functions
 * Helper functions to connect React frontend with Python backend
 */

// Base API URL - change this to your backend URL
const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8501'

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor (add auth tokens, etc.)
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor (handle errors globally)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ============================================================================
// AUTHENTICATION APIs
// ============================================================================

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise} User data and token
 */
export const loginUser = async (email, password) => {
  const response = await apiClient.post('/api/auth/login', { email, password })
  if (response.data.token) {
    localStorage.setItem('authToken', response.data.token)
  }
  return response.data
}

/**
 * Register new user
 * @param {Object} userData - User registration data
 * @returns {Promise} Created user data
 */
export const registerUser = async (userData) => {
  const response = await apiClient.post('/api/auth/register', userData)
  return response.data
}

/**
 * Logout user
 */
export const logoutUser = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('isAuthenticated')
}

// ============================================================================
// STOCK DATA APIs
// ============================================================================

/**
 * Fetch stock data for a symbol
 * @param {string} symbol - Stock symbol (e.g., 'AAPL')
 * @param {string} period - Time period (1d, 1w, 1m, 3m, 6m, 1y)
 * @returns {Promise} Stock historical data
 */
export const fetchStockData = async (symbol, period = '1m') => {
  const response = await apiClient.get(`/api/stocks/${symbol}`, {
    params: { period },
  })
  return response.data
}

/**
 * Fetch multiple stocks data
 * @param {Array<string>} symbols - Array of stock symbols
 * @returns {Promise} Array of stock data
 */
export const fetchMultipleStocks = async (symbols) => {
  const response = await apiClient.post('/api/stocks/batch', { symbols })
  return response.data
}

/**
 * Search stocks by name or symbol
 * @param {string} query - Search query
 * @returns {Promise} Array of matching stocks
 */
export const searchStocks = async (query) => {
  const response = await apiClient.get('/api/stocks/search', {
    params: { q: query },
  })
  return response.data
}

/**
 * Fetch detailed stock information
 * @param {string} symbol - Stock symbol (e.g., 'AAPL')
 * @returns {Promise} Comprehensive stock details including company info, financials, and historical data
 */
export const fetchStockDetails = async (symbol) => {
  const response = await apiClient.get(`/api/stocks/${symbol}/details`)
  return response.data
}

// ============================================================================
// TECHNICAL INDICATORS APIs
// ============================================================================

/**
 * Get technical indicators for a stock
 * @param {string} symbol - Stock symbol
 * @returns {Promise} Technical indicators (RSI, SMA, MACD, etc.)
 */
export const getTechnicalIndicators = async (symbol) => {
  const response = await apiClient.get(`/api/indicators/${symbol}`)
  return response.data
}

/**
 * Calculate RSI for a stock
 * @param {string} symbol - Stock symbol
 * @param {number} period - RSI period (default: 14)
 * @returns {Promise} RSI data
 */
export const calculateRSI = async (symbol, period = 14) => {
  const response = await apiClient.get(`/api/indicators/${symbol}/rsi`, {
    params: { period },
  })
  return response.data
}

// ============================================================================
// PREDICTION APIs
// ============================================================================

/**
 * Get price prediction for a stock
 * @param {string} symbol - Stock symbol
 * @param {number} days - Number of days to predict (default: 7)
 * @returns {Promise} Prediction data
 */
export const getPrediction = async (symbol, days = 7) => {
  const response = await apiClient.get(`/api/predictions/${symbol}`, {
    params: { days },
  })
  return response.data
}

/**
 * Get prediction confidence score
 * @param {string} symbol - Stock symbol
 * @returns {Promise} Confidence score and metrics
 */
export const getPredictionConfidence = async (symbol) => {
  const response = await apiClient.get(`/api/predictions/${symbol}/confidence`)
  return response.data
}

// ============================================================================
// AI ANALYST APIs
// ============================================================================

/**
 * Send message to AI analyst
 * @param {string} message - User message/question
 * @param {Array} context - Optional context data (stock data, etc.)
 * @returns {Promise} AI response
 */
export const sendAIMessage = async (message, context = []) => {
  const response = await apiClient.post('/api/ai/analyze', {
    message,
    context,
  })
  return response.data
}

/**
 * Get AI stock recommendation
 * @param {string} symbol - Stock symbol
 * @returns {Promise} AI recommendation
 */
export const getAIRecommendation = async (symbol) => {
  const response = await apiClient.get(`/api/ai/recommend/${symbol}`)
  return response.data
}

// ============================================================================
// PORTFOLIO APIs
// ============================================================================

/**
 * Get user portfolio
 * @returns {Promise} Portfolio data
 */
export const getPortfolio = async () => {
  const response = await apiClient.get('/api/portfolio')
  return response.data
}

/**
 * Add stock to portfolio
 * @param {Object} stockData - Stock data (symbol, quantity, price)
 * @returns {Promise} Updated portfolio
 */
export const addToPortfolio = async (stockData) => {
  const response = await apiClient.post('/api/portfolio/add', stockData)
  return response.data
}

/**
 * Remove stock from portfolio
 * @param {string} symbol - Stock symbol to remove
 * @returns {Promise} Updated portfolio
 */
export const removeFromPortfolio = async (symbol) => {
  const response = await apiClient.delete(`/api/portfolio/${symbol}`)
  return response.data
}

// ============================================================================
// MARKET DATA APIs
// ============================================================================

/**
 * Get market overview data
 * @returns {Promise} Market indices and stats
 */
export const getMarketOverview = async () => {
  const response = await apiClient.get('/api/market/overview')
  return response.data
}

/**
 * Get market movers (top gainers/losers)
 * @returns {Promise} Top movers data
 */
export const getMarketMovers = async () => {
  const response = await apiClient.get('/api/market/movers')
  return response.data
}

/**
 * Get sector performance
 * @returns {Promise} Sector allocation data
 */
export const getSectorPerformance = async () => {
  const response = await apiClient.get('/api/market/sectors')
  return response.data
}

// ============================================================================
// USAGE EXAMPLES
// ============================================================================

/*
// Example 1: Fetch stock data in a component
import { fetchStockData } from './utils/api'

const MyComponent = () => {
  const [stockData, setStockData] = useState(null)
  
  useEffect(() => {
    fetchStockData('AAPL', '1m')
      .then(data => setStockData(data))
      .catch(error => console.error(error))
  }, [])
  
  return <div>{stockData && <StockChart data={stockData} />}</div>
}

// Example 2: Send AI message
import { sendAIMessage } from './utils/api'

const handleSend = async (message) => {
  try {
    const response = await sendAIMessage(message)
    setMessages([...messages, response])
  } catch (error) {
    console.error('AI Error:', error)
  }
}

// Example 3: Login user
import { loginUser } from './utils/api'

const handleLogin = async (email, password) => {
  try {
    const userData = await loginUser(email, password)
    setUser(userData)
    navigate('/dashboard')
  } catch (error) {
    setError('Invalid credentials')
  }
}
*/

// Export default axios instance for custom requests
export default apiClient
