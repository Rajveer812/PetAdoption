import { motion } from 'framer-motion'
import { X, Navigation } from 'lucide-react'

export default function InteractiveMapModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 lg:p-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-5xl h-[85vh] bg-[var(--bg-base)] rounded-[40px] shadow-2xl flex flex-col overflow-hidden relative"
      >
        <div className="absolute top-6 right-6 z-20">
          <button onClick={onClose} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-gray-800 hover:scale-110 transition-transform">
            <X size={20} strokeWidth={3} />
          </button>
        </div>

        {/* Real Google Maps Iframe */}
        <div className="flex-1 w-full h-full relative bg-gray-100">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528001097!2d-74.14448744116035!3d40.69763123330689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1689269784381!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Bottom Panel */}
        <div className="h-auto bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] p-6 lg:p-8 flex flex-col justify-center z-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-1">PetHaven Main Shelter</h2>
              <p className="text-[var(--text-muted)]">3451 Washington Ave, 7.5km away</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs">Open Now</span>
                <span className="text-sm font-semibold">Closes at 8:00 PM</span>
              </div>
            </div>
            
            <a 
              href="https://maps.google.com" target="_blank" rel="noreferrer"
              className="w-full lg:w-auto bg-primary-red text-white font-bold py-4 px-8 rounded-2xl shadow-lg shadow-red-500/20 hover:scale-105 transition-transform flex items-center justify-center gap-2"
            >
              <Navigation size={20} fill="currentColor" />
              Open in Maps App
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
