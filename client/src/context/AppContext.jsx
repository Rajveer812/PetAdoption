import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export function AppProvider({ children }) {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  // Cart and Wishlist state
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light')

  const addToCart = (pet) => {
    setCart(prev => {
      if (prev.find(item => item.id === pet.id)) return prev
      return [...prev, pet]
    })
  }

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id))

  const toggleWishlist = (pet) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === pet.id)
      if (exists) return prev.filter(item => item.id !== pet.id)
      return [...prev, pet]
    })
  }

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      cart, addToCart, removeFromCart,
      wishlist, toggleWishlist
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => useContext(AppContext)
