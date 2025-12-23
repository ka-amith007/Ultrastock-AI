import { createContext, useContext, useState, useEffect } from 'react'

const StockContext = createContext()

export function StockProvider({ children }) {
  const [selectedStock, setSelectedStock] = useState('AAPL')

  useEffect(() => {
    console.log('📊 StockContext - Stock Changed to:', selectedStock)
  }, [selectedStock])

  const updateStock = (symbol) => {
    console.log('🔄 Updating stock from', selectedStock, 'to', symbol)
    setSelectedStock(symbol)
  }

  return (
    <StockContext.Provider value={{ selectedStock, setSelectedStock: updateStock }}>
      {children}
    </StockContext.Provider>
  )
}

export function useStock() {
  const context = useContext(StockContext)
  if (!context) {
    throw new Error('useStock must be used within a StockProvider')
  }
  return context
}
