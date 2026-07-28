import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Heart, ShoppingBag, Menu, X, Info, Mail, Moon, Sun, Search as SearchIcon, Sparkles, User, Video } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { useState } from 'react'

export default function Navbar() {
  const location = useLocation()
  const { cart, wishlist, theme, toggleTheme } = useAppContext()
  const [menuOpen, setMenuOpen] = useState(false)
  
  if (location.pathname === '/' || location.pathname === '/reels') return null

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/search', icon: SearchIcon, label: 'Explore' },
    { path: '/reels', icon: Video, label: 'Reels' },
    { path: '/match', icon: Sparkles, label: 'Match' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/wishlist', icon: Heart, label: 'Wishlist', badge: wishlist.length },
    { path: '/cart', icon: ShoppingBag, label: 'Cart', badge: cart.length },
  ]

  const menuItems = [
    { path: '/about', icon: Info, label: 'About Us' },
    { path: '/contact', icon: Mail, label: 'Contact Us' },
  ]

  return (
    <>
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[380px] bg-[var(--bg-surface)]/80 backdrop-blur-xl rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.1)] border border-[var(--border-subtle)] z-50 px-6 py-4 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path)
          const Icon = item.icon
          
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className="relative flex flex-col items-center justify-center w-12 h-12"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-primary-yellow/20 rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`relative z-10 transition-colors flex justify-center items-center ${isActive ? 'text-primary-yellow' : 'text-[var(--text-muted)]'}`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                {item.badge > 0 && (
                  <div className="absolute -top-2 -right-2 bg-primary-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {item.badge}
                  </div>
                )}
              </motion.div>
            </Link>
          )
        })}

        {/* Menu Toggle */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative flex flex-col items-center justify-center w-12 h-12 text-[var(--text-muted)]"
        >
          <Menu size={24} strokeWidth={2} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="lg:hidden fixed inset-x-0 bottom-24 p-4 z-40"
          >
            <div className="bg-[var(--bg-surface)]/95 backdrop-blur-2xl rounded-3xl p-6 shadow-2xl border border-[var(--border-subtle)] flex flex-col gap-4">
              <div className="flex justify-between items-center mb-2 border-b border-[var(--border-subtle)] pb-4">
                <span className="font-bold text-lg">Menu</span>
                <button onClick={() => setMenuOpen(false)} className="bg-[var(--bg-base)] p-2 rounded-full">
                  <X size={20} />
                </button>
              </div>
              
              {menuItems.map(item => (
                <Link 
                  key={item.path} to={item.path} 
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-4 text-[var(--text-muted)] hover:text-primary-yellow transition-colors"
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}

              <button onClick={toggleTheme} className="flex items-center gap-4 text-[var(--text-muted)] hover:text-primary-yellow transition-colors mt-2">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                <span className="font-medium">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
