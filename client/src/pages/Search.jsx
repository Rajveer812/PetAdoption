import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, Filter, X, Heart, Plus } from 'lucide-react'
import { categoriesData } from '../data/pets'
import { getPets } from '../services/api'
import { useAppContext } from '../context/AppContext'

export default function Search() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, cart, addToCart } = useAppContext()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [pets, setPets] = useState([])

  useEffect(() => {
    getPets().then(data => setPets(data)).catch(err => console.error(err))
  }, [])

  // Filter Logic
  const filteredPets = pets.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pet.breed.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCat = selectedCategory === 'all' || pet.category === selectedCategory
    return matchesSearch && matchesCat
  })

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="w-full h-full flex flex-col lg:flex-row bg-[var(--bg-base)] overflow-hidden"
    >
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden p-4 border-b border-[var(--border-subtle)] flex gap-3 bg-[var(--bg-surface)] z-10">
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
          <input 
            type="text" 
            placeholder="Search pets..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-xl py-2 pl-10 pr-4 outline-none text-[var(--text-main)]"
          />
        </div>
        <button onClick={() => setShowFilters(true)} className="p-2 bg-[var(--bg-base)] rounded-xl border border-[var(--border-subtle)]">
          <Filter size={20} className="text-[var(--text-main)]" />
        </button>
      </div>

      {/* Sidebar Filters (Desktop fixed, Mobile modal) */}
      <AnimatePresence>
        {(showFilters || window.innerWidth >= 1024) && (
          <motion.div 
            initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }}
            className={`
              ${showFilters ? 'fixed inset-0 z-50 bg-[var(--bg-surface)]/95 backdrop-blur-xl p-6 flex flex-col' : 'hidden lg:flex lg:w-72 lg:flex-col lg:p-6 lg:border-r lg:border-[var(--border-subtle)] lg:bg-[var(--bg-surface)]'}
            `}
          >
            <div className="flex justify-between items-center mb-6 lg:mb-8">
              <h2 className="text-xl font-bold">Filters</h2>
              {showFilters && (
                <button onClick={() => setShowFilters(false)} className="p-2 bg-[var(--bg-base)] rounded-full">
                  <X size={20} />
                </button>
              )}
            </div>

            {/* Desktop Search Bar */}
            <div className="hidden lg:block relative mb-8">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
              <input 
                type="text" 
                placeholder="Search pets, breeds..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-xl py-3 pl-10 pr-4 outline-none text-[var(--text-main)]"
              />
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-[var(--text-muted)] mb-3 uppercase text-xs tracking-wider">Category</h3>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => { setSelectedCategory('all'); setShowFilters(false) }}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${selectedCategory === 'all' ? 'bg-primary-yellow/20 text-primary-yellow font-bold' : 'hover:bg-[var(--bg-base)] text-[var(--text-main)]'}`}
                >
                  All Pets
                </button>
                {categoriesData.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.id); setShowFilters(false) }}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${selectedCategory === cat.id ? 'bg-primary-yellow/20 text-primary-yellow font-bold' : 'hover:bg-[var(--bg-base)] text-[var(--text-main)]'}`}
                  >
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Grid */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-area">
        <h1 className="text-2xl lg:text-3xl font-bold mb-2">Explore Pets</h1>
        <p className="text-[var(--text-muted)] mb-6">Found {filteredPets.length} pets matching your criteria.</p>

        {filteredPets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
            <SearchIcon size={48} className="mb-4 opacity-50" />
            <p className="text-xl font-medium">No pets found</p>
            <button onClick={() => { setSearchQuery(''); setSelectedCategory('all') }} className="mt-4 text-primary-yellow font-bold">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPets.map((pet, index) => {
              const isWishlisted = wishlist.some(item => item.id === pet.id)
              const isInCart = cart.some(item => item.id === pet.id)
              
              return (
                <motion.div
                  key={pet.id}
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.05 }}
                  onClick={() => navigate(`/details/${pet.id}`)}
                  className="relative rounded-3xl overflow-hidden cursor-pointer group bg-[var(--bg-surface)] border border-[var(--border-subtle)] h-64 shadow-sm hover:shadow-xl transition-all"
                >
                  <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                    <button onClick={(e) => { e.stopPropagation(); toggleWishlist(pet); }} className="w-8 h-8 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-primary-red transition-transform hover:scale-110">
                      <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={isWishlisted ? 0 : 2} />
                    </button>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
                    <div className="bg-primary-red/90 backdrop-blur-xl rounded-2xl p-3 flex justify-between items-end text-white border border-white/20">
                      <div>
                        <h3 className="text-lg font-bold mb-0.5">{pet.name}</h3>
                        <p className="text-[10px] text-white/80">{pet.breed} • {pet.age}</p>
                      </div>
                      <div className="text-sm font-bold bg-white/20 px-2 py-1 rounded-lg">{pet.price}</div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </div>
    </motion.div>
  )
}
