import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Bone, Activity, Sparkles } from 'lucide-react'

export default function VirtualPetGame({ pet }) {
  const [happiness, setHappiness] = useState(50)
  const [action, setAction] = useState(null) // 'feed', 'play', 'pet'

  const doAction = (type, amount) => {
    setAction(type)
    setHappiness(prev => Math.min(100, prev + amount))
    
    setTimeout(() => {
      setAction(null)
    }, 1500)
  }

  return (
    <div className="shrink-0 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl p-6 shadow-sm mb-8 overflow-hidden relative">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="text-primary-yellow" />
          Virtual Meet & Greet
        </h3>
        <div className="text-sm font-bold text-[var(--text-muted)]">
          Happiness: <span className="text-primary-red">{happiness}%</span>
        </div>
      </div>

      {/* Happiness Bar */}
      <div className="h-4 w-full bg-[var(--border-subtle)] rounded-full overflow-hidden mb-8">
        <motion.div 
          animate={{ width: `${happiness}%` }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="h-full bg-gradient-to-r from-primary-yellow to-primary-red"
        />
      </div>

      {/* Interactive Arena */}
      <div className="flex flex-col items-center justify-center py-6 relative">
        <AnimatePresence mode="wait">
          {action === 'feed' && (
            <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} className="absolute -top-4 text-4xl z-10">🍖</motion.div>
          )}
          {action === 'play' && (
            <motion.div initial={{ x: -50, opacity: 0, rotate: -180 }} animate={{ x: 50, opacity: 1, rotate: 180 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute top-0 text-4xl z-10">🎾</motion.div>
          )}
          {action === 'pet' && (
            <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1.5, opacity: 1, y: -20 }} exit={{ opacity: 0 }} className="absolute -top-4 text-primary-red z-10">
              <Heart size={48} fill="currentColor" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.img 
          animate={
            action === 'feed' ? { scale: [1, 1.1, 1], y: [0, -10, 0] } :
            action === 'play' ? { x: [-10, 10, -10, 10, 0], rotate: [-5, 5, -5, 5, 0] } :
            action === 'pet' ? { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] } :
            { scale: 1, y: 0, rotate: 0 }
          }
          transition={{ duration: 0.5 }}
          src={pet.image} 
          alt={pet.name} 
          className="w-32 h-32 rounded-full object-cover border-4 border-[var(--border-subtle)] shadow-xl z-0"
        />
      </div>

      {/* Actions */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <button 
          onClick={() => doAction('feed', 15)}
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-orange-50 text-orange-600 hover:bg-orange-100 transition-colors border border-orange-200"
        >
          <Bone size={24} />
          <span className="font-bold text-xs">Feed</span>
        </button>
        <button 
          onClick={() => doAction('play', 20)}
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors border border-blue-200"
        >
          <Activity size={24} />
          <span className="font-bold text-xs">Play</span>
        </button>
        <button 
          onClick={() => doAction('pet', 10)}
          className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors border border-pink-200"
        >
          <Heart size={24} />
          <span className="font-bold text-xs">Pet</span>
        </button>
      </div>
    </div>
  )
}
