import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, X, Sparkles, MapPin } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { getPets } from '../services/api'

export default function Matchmaker() {
  const { wishlist, toggleWishlist } = useAppContext()
  const [cards, setCards] = useState([])

  useEffect(() => {
    getPets().then(data => setCards(data)).catch(err => console.error(err))
  }, [])
  
  const handleSwipe = (direction, pet) => {
    // direction: 'left' (pass) or 'right' (like)
    if (direction === 'right') {
      const isWishlisted = wishlist.some(item => item.id === pet.id)
      if (!isWishlisted) {
        toggleWishlist(pet)
      }
    }
    
    // Remove the card from the stack
    setTimeout(() => {
      setCards(prev => prev.filter(c => c.id !== pet.id))
    }, 200)
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col items-center justify-center p-6 bg-[var(--bg-base)] overflow-hidden relative"
    >
      <div className="absolute top-8 left-0 right-0 text-center z-10 pointer-events-none">
        <h1 className="text-3xl lg:text-4xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="text-primary-yellow" />
          <span>Pet Matchmaker</span>
        </h1>
        <p className="text-[var(--text-muted)] mt-2">Swipe right to wishlist, left to pass!</p>
      </div>

      <div className="relative w-full max-w-sm h-[60vh] mt-12 flex items-center justify-center">
        {cards.length === 0 ? (
          <div className="text-center text-[var(--text-muted)]">
            <Heart size={64} className="mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold mb-2">You've seen them all!</h2>
            <p>Check your Wishlist to see your matches.</p>
          </div>
        ) : (
          <AnimatePresence>
            {cards.map((pet, index) => {
              // Only render the top 3 cards for performance
              if (index < cards.length - 3) return null

              const isTop = index === cards.length - 1
              return (
                <motion.div
                  key={pet.id}
                  drag={isTop ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(e, info) => {
                    const threshold = 100
                    if (info.offset.x > threshold) {
                      handleSwipe('right', pet)
                    } else if (info.offset.x < -threshold) {
                      handleSwipe('left', pet)
                    }
                  }}
                  initial={{ scale: 0.9, y: 40, opacity: 0 }}
                  animate={{ 
                    scale: isTop ? 1 : 1 - (cards.length - 1 - index) * 0.05,
                    y: (cards.length - 1 - index) * 20,
                    opacity: 1,
                    zIndex: index
                  }}
                  exit={{ x: 1000, opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute w-full h-full bg-[var(--bg-surface)] rounded-[40px] shadow-2xl overflow-hidden border-2 border-[var(--border-subtle)] cursor-grab active:cursor-grabbing origin-bottom"
                >
                  <img src={pet.image} alt={pet.name} className="w-full h-[70%] object-cover pointer-events-none" />
                  
                  {/* Info Section */}
                  <div className="p-6 h-[30%] flex flex-col justify-end bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)] to-transparent absolute bottom-0 left-0 right-0">
                    <div className="flex justify-between items-end mb-2">
                      <div>
                        <h2 className="text-3xl font-bold">{pet.name}, <span className="font-normal text-xl">{pet.age}</span></h2>
                        <p className="font-medium text-[var(--text-muted)]">{pet.breed}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[var(--text-muted)] text-sm">
                      <MapPin size={14} />
                      <span>7.5 km away</span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        )}
      </div>

      {/* Manual Swipe Buttons */}
      {cards.length > 0 && (
        <div className="flex gap-6 mt-12 z-10">
          <motion.button 
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('left', cards[cards.length - 1])}
            className="w-16 h-16 rounded-full bg-[var(--bg-surface)] border-2 border-red-200 text-red-500 flex items-center justify-center shadow-lg shadow-red-500/10"
          >
            <X size={32} strokeWidth={3} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('right', cards[cards.length - 1])}
            className="w-16 h-16 rounded-full bg-primary-yellow text-white flex items-center justify-center shadow-lg shadow-yellow-500/30"
          >
            <Heart size={28} fill="currentColor" />
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}
