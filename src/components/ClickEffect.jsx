import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PawPrint } from 'lucide-react'

// Simple Web Audio API for UI sounds
const playPopSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {
    // Ignore audio errors
  }
}

export default function ClickEffect() {
  const [clicks, setClicks] = useState([])

  useEffect(() => {
    const handleClick = (e) => {
      // Don't trigger on scrollbars or out of bounds
      if (e.clientX <= 0 || e.clientY <= 0) return
      
      const newClick = { id: Date.now(), x: e.clientX, y: e.clientY }
      setClicks(prev => [...prev, newClick])
      playPopSound()

      // Remove after animation completes
      setTimeout(() => {
        setClicks(prev => prev.filter(c => c.id !== newClick.id))
      }, 1000)
    }

    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000] overflow-hidden">
      <AnimatePresence>
        {clicks.map(click => (
          <motion.div
            key={click.id}
            initial={{ opacity: 1, scale: 0, rotate: Math.random() * 30 - 15 }}
            animate={{ opacity: 0, scale: 2, y: -20 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute text-primary-yellow/60 drop-shadow-md"
            style={{ left: click.x - 16, top: click.y - 16 }}
          >
            <PawPrint size={32} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
