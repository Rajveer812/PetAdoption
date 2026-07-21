import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Login from './pages/Login'
import Home from './pages/Home'
import Details from './pages/Details'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Search from './pages/Search'
import Matchmaker from './pages/Matchmaker'
import Profile from './pages/Profile'
import Reels from './pages/Reels'
import Checkout from './pages/Checkout'
import Impact from './pages/Impact'
import CustomCursor from './components/CustomCursor'
import ClickEffect from './components/ClickEffect'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

function App() {
  const location = useLocation()

  return (
    <div className="w-full min-h-screen bg-mesh flex selection:bg-primary-yellow selection:text-white font-sans text-[var(--text-main)]">
      <CustomCursor />
      <ClickEffect />
      
      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className={`flex-1 flex justify-center transition-all duration-300 ${location.pathname !== '/' ? 'lg:pl-64' : ''}`}>
        <div className={`w-full ${location.pathname === '/' ? 'max-w-[428px] h-[100dvh] sm:h-[90vh] sm:my-auto sm:rounded-[40px] sm:shadow-2xl sm:border-[8px] sm:border-[var(--border-subtle)]' : 'max-w-7xl'} relative overflow-hidden flex flex-col bg-[var(--bg-surface)] lg:bg-transparent shadow-none lg:shadow-none`}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Login />} />
              <Route path="/home" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/match" element={<Matchmaker />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/reels" element={<Reels />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/details/:id" element={<Details />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Routes>
          </AnimatePresence>
          {/* Mobile Bottom Nav */}
          <Navbar />
        </div>
      </div>
    </div>
  )
}

export default App
