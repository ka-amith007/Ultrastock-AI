# 🚀 UltraStock AI - Frontend

A modern, responsive React frontend for AI-driven stock market prediction and visualization.

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, professional design with Tailwind CSS
- 📊 **Interactive Charts** - Real-time stock data visualization with Recharts
- 🤖 **AI Chat Analyst** - Intelligent stock analysis powered by Groq Llama 3.3
- 📈 **Price Predictions** - ML-based 7-day stock price forecasts
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile
- 🔐 **Authentication** - Secure login and registration pages
- 🎯 **Technical Indicators** - RSI, SMA, MACD, and more
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Composable charting library
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API calls

## 📦 Installation

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Setup Steps

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Layout.jsx
│   │   ├── StockCard.jsx
│   │   └── MarketOverview.jsx
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Analytics.jsx
│   │   ├── Predictions.jsx
│   │   └── AIAnalyst.jsx
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Key Components

### Authentication
- **Login Page** - User authentication with modern UI
- **Register Page** - User registration with validation

### Dashboard
- **Portfolio Overview** - Key metrics and statistics
- **Market Overview** - Interactive market charts
- **Watchlist** - Track your favorite stocks

### Analytics
- **Technical Indicators** - RSI, SMA, MACD analysis
- **Performance Charts** - Monthly profit/loss visualization
- **Sector Allocation** - Portfolio distribution

### Predictions
- **7-Day Forecast** - AI-powered price predictions
- **Confidence Scores** - Model accuracy metrics
- **Recommendations** - Buy/Sell/Hold suggestions

### AI Analyst
- **Chat Interface** - Interactive AI conversations
- **Stock Analysis** - Real-time insights
- **Quick Suggestions** - Pre-made queries

## 🎯 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔧 Configuration

### Tailwind CSS
Custom color palette and animations are defined in `tailwind.config.js`:
- Primary colors (blue theme)
- Dark theme colors
- Custom animations (fade-in, slide-up)

### Vite
Configured in `vite.config.js`:
- Port: 3000
- Proxy to backend: localhost:8501

## 🌐 Backend Integration

The frontend is designed to work with the Python Streamlit backend:

```javascript
// API calls example
import axios from 'axios'

const fetchStockData = async (symbol) => {
  const response = await axios.get(`/api/stocks/${symbol}`)
  return response.data
}
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#0ea5e9)
- **Dark Background**: #0f172a - #1e293b
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Warning**: Yellow (#f59e0b)

### Typography
- **Font Family**: Inter
- **Sizes**: xs (12px) to 3xl (30px)

### Spacing
- **Base unit**: 4px (Tailwind's spacing scale)

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px
- **Large Desktop**: > 1280px

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🔐 Environment Variables

Create a `.env` file:
```env
VITE_API_URL=http://localhost:8501
VITE_GROQ_API_KEY=your_api_key_here
```

## 🐛 Troubleshooting

### Issue: Dependencies not installing
```bash
# Clear cache
npm cache clean --force
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json
# Reinstall
npm install
```

### Issue: Port already in use
Change port in `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

## 📝 License

© 2025 UltraStock AI. All rights reserved.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email: support@ultrastock-ai.com

---

Built with ❤️ by the UltraStock AI Team
