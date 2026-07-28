import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Heart, MessageCircle, Share2, Music, Check, ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getPets } from '../services/api'
import { useAppContext } from '../context/AppContext'

// Using public placeholder videos for demonstration
const videoUrls = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
]

export default function Reels() {
  const navigate = useNavigate()
  const { toggleWishlist, wishlist } = useAppContext()
  const [activeVideoIndex, setActiveVideoIndex] = useState(0)
  const [pets, setPets] = useState([])
  const containerRef = useRef(null)

  useEffect(() => {
    getPets().then(data => setPets(data)).catch(err => console.error(err))
  }, [])

  const handleScroll = () => {
    if (!containerRef.current) return
    const index = Math.round(containerRef.current.scrollTop / window.innerHeight)
    setActiveVideoIndex(index)
  }

  return (
    <div className="w-full h-[100dvh] lg:h-screen bg-black relative">
      {/* Top Bar */}
      <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-center z-50 pointer-events-none">
        <button onClick={() => navigate(-1)} className="pointer-events-auto w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white border border-white/20 hover:bg-white/20 transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="text-white font-bold tracking-widest text-lg drop-shadow-md">
          PET REELS
        </div>
        <div className="w-10"></div>
      </div>

      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="w-full h-full overflow-y-scroll snap-y snap-mandatory hide-scrollbar"
        style={{ scrollBehavior: 'smooth' }}
      >
        {pets.map((pet, index) => {
          const isWishlisted = wishlist.some(item => item.id === pet.id)
          const isActive = index === activeVideoIndex
          const videoSrc = index % 2 === 0 ? videoUrls[0] : videoUrls[1]

          return (
            <div key={pet.id} className="w-full h-full snap-start relative flex items-center justify-center bg-zinc-900">
              <VideoPlayer src={videoSrc} isActive={isActive} />

              {/* Overlay Content */}
              <div className="absolute bottom-0 inset-x-0 p-6 pb-24 lg:pb-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex justify-between items-end">
                
                {/* Left: Info */}
                <div className="flex-1 text-white pr-12">
                  <h2 className="text-2xl font-bold mb-2">@{pet.name.toLowerCase()}</h2>
                  <p className="text-sm text-gray-200 line-clamp-2 mb-3">
                    {pet.desc} #adoptme #cute #pet
                  </p>
                  <div className="flex items-center gap-2 text-xs font-semibold bg-white/20 w-max px-3 py-1.5 rounded-full backdrop-blur-sm">
                    <Music size={14} />
                    <span>Original Audio - PetHaven</span>
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
                      <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
                    </div>
                    <button className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-primary-red rounded-full flex items-center justify-center text-white border-2 border-black">
                      <Check size={14} strokeWidth={4} />
                    </button>
                  </div>

                  <button onClick={() => toggleWishlist(pet)} className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Heart size={28} className={isWishlisted ? 'text-primary-red' : 'text-white'} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={isWishlisted ? 0 : 2} />
                    </div>
                    <span className="text-white text-xs font-semibold">{isWishlisted ? 'Saved' : 'Save'}</span>
                  </button>

                  <button className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageCircle size={28} className="text-white" />
                    </div>
                    <span className="text-white text-xs font-semibold">Chat</span>
                  </button>

                  <button className="flex flex-col items-center gap-1 group">
                    <div className="w-12 h-12 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Share2 size={28} className="text-white" />
                    </div>
                    <span className="text-white text-xs font-semibold">Share</span>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function VideoPlayer({ src, isActive }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch(e => console.log('Auto-play blocked:', e))
    } else if (!isActive && videoRef.current) {
      videoRef.current.pause()
    }
  }, [isActive])

  return (
    <video
      ref={videoRef}
      src={src}
      className="w-full h-full object-cover"
      loop
      muted // Muted to allow auto-play
      playsInline
    />
  )
}
