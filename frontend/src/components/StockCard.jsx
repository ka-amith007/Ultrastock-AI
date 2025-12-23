import { TrendingUp, TrendingDown } from 'lucide-react'

/**
 * StockCard Component
 * Individual stock card with price and change info
 */
function StockCard({ stock }) {
  const isPositive = stock.change > 0

  return (
    <div className="card-hover p-4 cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-primary-400 transition-colors">
            {stock.symbol}
          </h3>
          <p className="text-sm text-dark-400">{stock.name}</p>
        </div>
        {isPositive ? (
          <div className="w-8 h-8 bg-green-500/10 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
        ) : (
          <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center">
            <TrendingDown className="w-4 h-4 text-red-400" />
          </div>
        )}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white">${stock.price.toFixed(2)}</p>
        </div>
        <div className="text-right">
          <p className={`text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '+' : ''}{stock.change.toFixed(2)}
          </p>
          <p className={`text-xs ${isPositive ? 'text-green-400/70' : 'text-red-400/70'}`}>
            ({isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%)
          </p>
        </div>
      </div>
    </div>
  )
}

export default StockCard
