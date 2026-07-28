import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { ChevronLeft, MapPin, Heart, Target, ShoppingCart } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { getPetById } from '../services/api'
import QuizModal from '../components/QuizModal'
import PetChatbot from '../components/PetChatbot'
import ModelViewerModal from '../components/ModelViewerModal'
import VirtualPetGame from '../components/VirtualPetGame'
import InteractiveMapModal from '../components/InteractiveMapModal'
import SponsorModal from '../components/SponsorModal'
import { Volume2, Coins } from 'lucide-react'

export default function Details() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { toggleWishlist, wishlist } = useAppContext()
  const [showQuiz, setShowQuiz] = useState(false)
  const [showAR, setShowAR] = useState(false)
  const [showMap, setShowMap] = useState(false)
  const [showSponsor, setShowSponsor] = useState(false)
  const [pet, setPet] = useState(null)

  useEffect(() => {
    getPetById(id).then(data => setPet(data)).catch(err => console.error(err))
  }, [id])

  if (!pet) {
    return <div className="w-full h-full flex items-center justify-center text-primary-red font-bold text-xl">Loading Pet Data...</div>
  }

  const isWishlisted = wishlist.some(item => item.id === pet.id)

  const playSound = () => {
    const audioUrl = pet.category === 'dogs' 
      ? 'https://actions.google.com/sounds/v1/animals/dog_barking.ogg'
      : 'https://actions.google.com/sounds/v1/animals/cat_meow.ogg'
    new Audio(audioUrl).play().catch(e => console.log('Audio error:', e))
  }

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
        className="w-full h-full flex flex-col lg:flex-row bg-[var(--bg-base)] overflow-y-auto lg:overflow-hidden relative scroll-area"
      >
        {/* Mobile Top Header Buttons */}
        <div className="lg:hidden absolute top-6 w-full px-6 flex justify-between z-20">
          <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/40">
            <ChevronLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button onClick={playSound} className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/40 hover:bg-white/50">
              <Volume2 size={20} />
            </button>
            <button onClick={() => toggleWishlist(pet)} className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-primary-red border border-white/40">
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={isWishlisted ? 0 : 2} />
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/2 h-[55vh] lg:h-full relative lg:rounded-r-[40px] overflow-hidden lg:shadow-[20px_0_40px_rgba(0,0,0,0.1)] z-10">
          <motion.img 
            initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}
            src={pet.image} alt={pet.name} className="w-full h-full object-cover" 
          />
          
          {/* Floating Info Card */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2, type: 'spring' }}
            className="absolute -bottom-2 lg:bottom-12 left-6 right-6 lg:left-12 lg:right-12 bg-primary-yellow/95 backdrop-blur-xl rounded-3xl p-5 shadow-xl flex justify-between border border-yellow-400/50"
          >
            <div className="flex flex-col items-center flex-1">
              <span className="text-sm font-bold text-gray-900">{pet.gender}</span>
              <span className="text-xs font-semibold text-gray-700">Sex</span>
            </div>
            <div className="w-px h-10 bg-yellow-600/20"></div>
            <div className="flex flex-col items-center flex-1">
              <span className="text-sm font-bold text-gray-900">{pet.age}</span>
              <span className="text-xs font-semibold text-gray-700">Age</span>
            </div>
            <div className="w-px h-10 bg-yellow-600/20"></div>
            <div className="flex flex-col items-center flex-1">
              <span className="text-sm font-bold text-gray-900">{pet.category === 'cats' ? 'Feline' : 'Canine'}</span>
              <span className="text-xs font-semibold text-gray-700">Type</span>
            </div>
          </motion.div>
        </div>

        {/* Content Section */}
        <div className="flex-1 px-6 lg:px-12 pt-20 lg:pt-10 pb-32 flex flex-col lg:justify-start overflow-y-auto">
          <div className="hidden lg:flex justify-between items-center mb-8 shrink-0">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-[var(--text-muted)] hover:text-primary-yellow transition-colors">
              <ChevronLeft size={20} />
              <span className="font-semibold">Back</span>
            </button>
            <div className="flex gap-3">
              <button onClick={playSound} className={`p-3 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-primary-yellow transition-colors`}>
                 <Volume2 size={24} />
              </button>
              <button onClick={() => toggleWishlist(pet)} className={`p-3 rounded-full border ${isWishlisted ? 'border-primary-red bg-primary-red/10 text-primary-red' : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-primary-red'}`}>
                 <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
              </button>
            </div>
          </div>

          <div className="flex justify-between items-end mb-2">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-[var(--text-main)] mb-2">{pet.name}</h1>
              <p className="text-lg font-medium text-[var(--text-muted)]">{pet.breed}</p>
            </div>
            <span className="text-3xl font-bold text-primary-yellow">{pet.price}</span>
          </div>
          
          <div className="flex items-center gap-2 text-[var(--text-muted)] mb-8 mt-2">
            <MapPin size={18} className="text-primary-red" />
            <span className="text-md font-medium">3451 Washington Ave, 7.5km</span>
          </div>

          <VirtualPetGame pet={pet} />

          {/* Traits */}
          <div className="flex gap-4 mb-8">
            <div className="flex-1 bg-primary-red/10 border border-primary-red/20 rounded-3xl py-4 flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white text-primary-red flex items-center justify-center shadow-sm">
                <Heart size={24} />
              </div>
              <span className="text-sm font-bold text-[var(--text-main)]">House Trained</span>
            </div>
            <div className="flex-1 bg-primary-red/10 border border-primary-red/20 rounded-3xl py-4 flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-white text-primary-red flex items-center justify-center shadow-sm">
                <Target size={24} />
              </div>
              <span className="text-sm font-bold text-[var(--text-main)]">Pet Friendly</span>
            </div>
          </div>

          <div className="mb-10 mt-6">
            <h3 className="text-xl font-bold text-[var(--text-main)] mb-3">About {pet.name}</h3>
            <p className="text-[var(--text-muted)] leading-relaxed text-lg">
              {pet.desc}
            </p>
          </div>

          {/* New Interactive Actions */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button onClick={() => setShowMap(true)} className="col-span-2 relative h-32 rounded-3xl overflow-hidden shadow-sm group border border-[var(--border-subtle)]">
              <div className="absolute inset-0 bg-blue-100/50 backdrop-blur-[2px] flex items-center justify-center z-10 transition-colors group-hover:bg-blue-100/30">
                <div className="flex flex-col items-center text-blue-700">
                  <MapPin size={24} className="mb-1" />
                  <span className="font-bold text-sm">View Shelter on Map</span>
                </div>
              </div>
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-full object-cover" alt="Map" />
            </button>

            <button 
              onClick={playSound}
              className="bg-[var(--bg-surface)] border border-blue-200 p-4 rounded-3xl flex flex-col items-center justify-center gap-2 hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm group"
            >
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                <Volume2 size={24} />
              </div>
              <span className="text-xs font-bold">Hear {pet.category === 'dogs' ? 'Bark' : 'Meow'}</span>
            </button>

            <button 
              onClick={() => setShowAR(true)}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 rounded-3xl flex flex-col items-center justify-center gap-2 hover:border-primary-red hover:text-primary-red transition-all shadow-sm"
            >
              <div className="w-10 h-10 rounded-full bg-primary-red/10 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
              </div>
              <span className="text-xs font-bold">View 3D Model</span>
            </button>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row gap-4 w-full">
            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setShowSponsor(true)}
              className="flex-1 bg-pink-100 text-pink-600 border-2 border-pink-200 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-pink-200 transition-colors"
            >
              <Coins size={24} />
              <span>Sponsor</span>
            </motion.button>

            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setShowQuiz(true)}
              className="flex-[2] bg-primary-red text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-[0_10px_20px_rgba(255,59,48,0.3)] transition-all"
            >
              <ShoppingCart size={24} />
              <span>Adopt {pet.name}</span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      <PetChatbot pet={pet} />
      
      <ModelViewerModal pet={pet} isOpen={showAR} onClose={() => setShowAR(false)} />
      <InteractiveMapModal isOpen={showMap} onClose={() => setShowMap(false)} />
      <SponsorModal pet={pet} isOpen={showSponsor} onClose={() => setShowSponsor(false)} />

      <AnimatePresence>
        {showQuiz && <QuizModal pet={pet} isOpen={showQuiz} onClose={() => setShowQuiz(false)} />}
      </AnimatePresence>
    </>
  )
}
