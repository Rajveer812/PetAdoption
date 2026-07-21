import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Heart, Coffee, Bone, Home as HomeIcon } from 'lucide-react'
import confetti from 'canvas-confetti'

export default function SponsorModal({ pet, isOpen, onClose }) {
  const [selectedTier, setSelectedTier] = useState(null)
  const [donated, setDonated] = useState(false)

  const tiers = [
    { id: 'bronze', amount: 10, icon: Coffee, title: "Coffee Tier", desc: "Buy some premium treats" },
    { id: 'silver', amount: 25, icon: Bone, title: "Bone Tier", desc: "Sponsor a week of food" },
    { id: 'gold', amount: 50, icon: HomeIcon, title: "Hero Tier", desc: "Fund medical checkups" }
  ]

  const handleDonate = () => {
    if (!selectedTier) return
    setDonated(true)
    
    const end = Date.now() + 3 * 1000
    const colors = ['#fbbf24', '#ef4444']

    ;(function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }())

    setTimeout(() => {
      onClose()
      setDonated(false)
      setSelectedTier(null)
    }, 3500)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-md bg-[var(--bg-base)] rounded-[40px] shadow-2xl relative overflow-hidden"
      >
        {/* Header Image */}
        <div className="h-40 relative">
          <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
          <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/60">
            <X size={20} />
          </button>
        </div>

        <div className="px-8 pb-8 pt-2">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Sponsor {pet.name}</h2>
            <p className="text-[var(--text-muted)] text-sm">Not ready to adopt? You can still help! Your donation goes directly to providing {pet.name} with food, toys, and care.</p>
          </div>

          {/* Goal Progress */}
          <div className="bg-[var(--bg-surface)] p-4 rounded-2xl border border-[var(--border-subtle)] mb-6">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span>Monthly Goal</span>
              <span className="text-primary-red">$120 / $200</span>
            </div>
            <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }} animate={{ width: '60%' }} transition={{ delay: 0.5, duration: 1 }}
                className="h-full bg-primary-red rounded-full"
              />
            </div>
          </div>

          {/* Tiers */}
          <div className="flex flex-col gap-3 mb-6">
            {tiers.map(tier => {
              const isSelected = selectedTier === tier.id
              const Icon = tier.icon
              return (
                <button 
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all ${isSelected ? 'border-primary-yellow bg-primary-yellow/10 shadow-md' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-gray-300'}`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isSelected ? 'bg-primary-yellow text-white' : 'bg-gray-100 text-gray-500'}`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold">{tier.title}</h4>
                    <p className="text-xs text-[var(--text-muted)]">{tier.desc}</p>
                  </div>
                  <div className="text-lg font-black">${tier.amount}</div>
                </button>
              )
            })}
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleDonate}
            disabled={!selectedTier || donated}
            className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg ${!selectedTier ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : donated ? 'bg-green-500 text-white shadow-green-500/30' : 'bg-primary-red text-white shadow-red-500/30'}`}
          >
            {donated ? (
              <span>Thanks for your help! 💖</span>
            ) : (
              <>
                <Heart size={20} fill="currentColor" />
                <span>Donate Now</span>
              </>
            )}
          </motion.button>

        </div>
      </motion.div>
    </div>
  )
}
