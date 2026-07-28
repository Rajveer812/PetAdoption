import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Heart, ShoppingBag, Info, Mail, Moon, Sun, PawPrint, Search as SearchIcon, Sparkles, User, Video } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function Sidebar() {
  const location = useLocation()
  const { theme, toggleTheme, cart, wishlist } = useAppContext()

  if (location.pathname === '/' || location.pathname === '/reels') return null

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/search', icon: SearchIcon, label: 'Explore' },
    { path: '/reels', icon: Video, label: 'Reels' },
    { path: '/match', icon: Sparkles, label: 'Matchmaker' },
    { path: '/profile', icon: User, label: 'Profile' },
    { path: '/wishlist', icon: Heart, label: 'Wishlist', badge: wishlist.length },
    { path: '/cart', icon: ShoppingBag, label: 'Cart', badge: cart.length },
    { path: '/impact', icon: Info, label: 'Our Impact' },
  ]

  return (
    <div className="hidden lg:flex flex-col w-64 h-[100dvh] bg-[var(--bg-surface)]/60 backdrop-blur-3xl border-r border-[var(--border-subtle)] p-6 fixed left-0 top-0 z-40 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      
      {/* Logo */}
      <div className="flex items-center gap-3 mb-12 mt-4 px-2">
        <div className="w-10 h-10 rounded-xl bg-primary-yellow text-white flex items-center justify-center shadow-lg shadow-yellow-200/50">
          <PawPrint size={24} />
        </div>
        <span className="text-xl font-bold tracking-tight">PetHaven</span>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path)
          const Icon = item.icon
          
          return (
            <Link 
              key={item.path} 
              to={item.path}
              className="relative flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary-yellow/10 border border-primary-yellow/20 rounded-2xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              
              <Icon 
                size={22} 
                className={`relative z-10 transition-colors ${isActive ? 'text-primary-yellow' : 'text-[var(--text-muted)] group-hover:text-[var(--text-main)]'}`} 
                strokeWidth={isActive ? 2.5 : 2} 
              />
              
              <span className={`relative z-10 font-medium transition-colors ${isActive ? 'text-primary-yellow' : 'text-[var(--text-muted)] group-hover:text-[var(--text-main)]'}`}>
                {item.label}
              </span>

              {item.badge > 0 && (
                <div className="relative z-10 ml-auto bg-primary-red text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </div>
              )}
            </Link>
          )
        })}
      </div>

      {/* Footer / Theme Toggle */}
      <div className="mt-auto pt-6 border-t border-[var(--border-subtle)] px-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/100?img=11" alt="User" className="w-10 h-10 rounded-full border-2 border-[var(--border-subtle)]" />
          <div className="flex flex-col">
            <span className="text-sm font-bold">David S.</span>
            <span className="text-xs text-[var(--text-muted)]">Adopter</span>
          </div>
        </div>
        
        <button 
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full bg-[var(--bg-base)] flex items-center justify-center text-[var(--text-muted)] hover:text-primary-yellow transition-colors border border-[var(--border-subtle)]"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  )
}
