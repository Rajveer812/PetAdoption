import { motion } from 'framer-motion'
import { useAppContext } from '../context/AppContext'
import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useAppContext()
  const navigate = useNavigate()

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col p-6 overflow-y-auto lg:p-12"
    >
      <h1 className="text-3xl font-bold mb-6">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
          <Heart size={64} className="mb-4 text-[var(--border-subtle)]" />
          <p className="text-lg font-medium">Your wishlist is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((pet, index) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl overflow-hidden cursor-pointer group bg-[var(--bg-surface)] border border-[var(--border-subtle)] h-64"
              onClick={() => navigate(`/details/${pet.id}`)}
            >
              <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
              <button 
                onClick={(e) => { e.stopPropagation(); toggleWishlist(pet); }}
                className="absolute top-4 right-4 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-primary-red"
              >
                <Heart size={20} fill="currentColor" />
              </button>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="bg-primary-red/90 backdrop-blur-md rounded-2xl p-4 flex justify-between items-end text-white shadow-lg">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{pet.name}</h3>
                    <p className="text-xs text-white/80">{pet.breed}</p>
                  </div>
                  <div className="text-lg font-bold">{pet.price}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
