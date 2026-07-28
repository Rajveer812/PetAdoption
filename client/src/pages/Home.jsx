import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, SlidersHorizontal, Heart, Plus, Play, Dog, Cat, Bird, Fish } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { categoriesData } from '../data/pets'
import { getPets } from '../services/api'
import QuizModal from '../components/QuizModal'

export default function Home() {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, cart } = useAppContext()
  const [selectedPetForQuiz, setSelectedPetForQuiz] = useState(null)
  const [pets, setPets] = useState([])
  const [stories, setStories] = useState([])

  useEffect(() => {
    getPets().then(data => {
      setPets(data)
      setStories(data.slice(0, 5))
    }).catch(err => console.error(err))
  }, [])

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
        className="w-full h-full flex flex-col overflow-y-auto scroll-area pb-24 lg:pb-12 relative"
      >
        {/* Header & Search Area */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 p-6 lg:p-12 pb-4 lg:pb-6 shrink-0">
          <div className="flex items-center justify-between lg:w-1/3">
            <div className="flex gap-3 items-center">
              <div className="w-12 h-12 rounded-full bg-primary-red/10 text-primary-red flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-[var(--text-muted)] font-bold uppercase tracking-wider">Location</span>
                <span className="text-sm font-semibold text-[var(--text-main)]">3451 Washington Ave, 7.5km</span>
              </div>
            </div>
            <div className="lg:hidden w-10 h-10 rounded-full overflow-hidden border-2 border-primary-red/20 shrink-0">
              <img src="https://i.pravatar.cc/100?img=11" alt="User Profile" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Search */}
          <div className="flex gap-3 flex-1" onClick={() => navigate('/search')}>
            <div className="flex-1 relative cursor-pointer">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={20} />
              <div className="w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl py-4 pl-12 pr-4 text-[var(--text-muted)] transition-all shadow-sm">
                Search pets, breeds, or location...
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-14 h-14 bg-primary-red rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-500/20 shrink-0">
              <SlidersHorizontal size={20} />
            </motion.button>
          </div>
        </div>

        {/* Pet Stories (Instagram Style) */}
        <div className="px-6 lg:px-12 mb-8 flex gap-4 overflow-x-auto scroll-area pb-4 pt-2 shrink-0">
          {stories.map((story, i) => (
            <motion.div 
              key={`story-${story.id}`}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 cursor-pointer group shrink-0"
              onClick={() => navigate(`/details/${story.id}`)}
            >
              <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-primary-yellow to-primary-red">
                <div className="w-full h-full bg-white rounded-full p-0.5 relative overflow-hidden">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={20} className="text-white fill-white" />
                  </div>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--text-main)]">{story.name}</span>
            </motion.div>
          ))}
        </div>

        {/* Main Content Layout */}
        <div className="px-6 lg:px-12 flex flex-col gap-8">
          
          {/* Banner & Categories Row on Desktop */}
          <div className="flex flex-col lg:flex-row gap-6">
            <motion.div whileHover={{ scale: 1.01 }} className="flex-1 bg-primary-yellow rounded-[32px] p-8 relative overflow-hidden shadow-xl shadow-yellow-500/10 min-h-[160px]">
              <div className="relative z-10 lg:w-3/4">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">50% Off on all<br/>Cats Adoption</h2>
                <button onClick={() => navigate('/search')} className="bg-primary-red text-white font-bold px-6 py-3 rounded-full shadow-lg hover:shadow-red-500/40 transition-shadow">
                  Adopt Now
                </button>
              </div>
              <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 lg:w-56 lg:h-56">
                 <img src="/cat.png" alt="Promo Cat" className="w-full h-full object-cover drop-shadow-2xl scale-125 origin-bottom-right mix-blend-multiply opacity-90 rounded-tl-full" />
              </div>
            </motion.div>

            {/* Categories Grid */}
            <div className="flex justify-between lg:grid lg:grid-cols-2 lg:gap-4 lg:w-64">
              {categoriesData.map((cat, index) => {
                const IconComponent = cat.name === 'Dogs' ? Dog : 
                                      cat.name === 'Cats' ? Cat : 
                                      cat.name === 'Birds' ? Bird : 
                                      Fish
                                      
                return (
                  <motion.div 
                    key={cat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}
                    onClick={() => navigate('/search')}
                    className="flex flex-col lg:flex-row items-center lg:bg-[var(--bg-surface)] lg:p-3 lg:rounded-2xl lg:border lg:border-[var(--border-subtle)] gap-2 lg:gap-4 cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <div className={`w-14 h-14 lg:w-12 lg:h-12 rounded-full flex items-center justify-center ${cat.color} ${cat.text}`}>
                      <IconComponent size={24} />
                    </div>
                    <span className="text-xs lg:text-sm font-semibold text-[var(--text-muted)] lg:text-[var(--text-main)]">{cat.name}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Pet Feed Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
            {pets.map((pet, index) => {
              const isWishlisted = wishlist.some(item => item.id === pet.id)
              const isInCart = cart.some(item => item.id === pet.id)
              
              return (
                <motion.div
                  key={pet.id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => navigate(`/details/${pet.id}`)}
                  className="relative rounded-[32px] overflow-hidden cursor-pointer group bg-[var(--bg-surface)] border border-[var(--border-subtle)] h-72 sm:h-80 shadow-sm hover:shadow-2xl transition-all duration-300"
                >
                  <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Top Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                    <button 
                      onClick={(e) => { e.stopPropagation(); toggleWishlist(pet); }}
                      className="w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-primary-red transition-transform hover:scale-110"
                    >
                      <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={isWishlisted ? 0 : 2} />
                    </button>
                    <button 
                      onClick={(e) => { 
                        e.stopPropagation(); 
                        if (!isInCart) setSelectedPetForQuiz(pet); 
                      }}
                      className={`w-10 h-10 backdrop-blur-md rounded-full flex items-center justify-center transition-transform hover:scale-110 ${isInCart ? 'bg-primary-yellow text-white' : 'bg-white/30 text-white'}`}
                    >
                      <Plus size={22} className={isInCart ? 'rotate-45 transition-transform' : ''} />
                    </button>
                  </div>

                  {/* Info Card */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                    <div className="bg-primary-red/90 backdrop-blur-xl rounded-2xl p-4 flex justify-between items-end text-white shadow-lg border border-white/20">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{pet.name}</h3>
                        <p className="text-xs text-white/80">{pet.breed} • {pet.age} • {pet.gender}</p>
                      </div>
                      <div className="text-lg font-bold bg-white/20 px-3 py-1 rounded-xl">{pet.price}</div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {selectedPetForQuiz && (
          <QuizModal 
            pet={selectedPetForQuiz} 
            isOpen={!!selectedPetForQuiz} 
            onClose={() => setSelectedPetForQuiz(null)} 
          />
        )}
      </AnimatePresence>
    </>
  )
}
