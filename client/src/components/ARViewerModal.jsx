import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Camera, Maximize } from 'lucide-react'

export default function ARViewerModal({ pet, isOpen, onClose }) {
  const videoRef = useRef(null)
  const [stream, setStream] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (isOpen) {
      const startCamera = async () => {
        try {
          const mediaStream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } // Prefer back camera on mobile
          })
          setStream(mediaStream)
          if (videoRef.current) {
            videoRef.current.srcObject = mediaStream
          }
        } catch (err) {
          console.error("Camera access denied:", err)
          setError(true)
        }
      }
      startCamera()
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
        setStream(null)
      }
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black">
      <button onClick={onClose} className="absolute top-6 right-6 z-50 p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/80 transition-colors">
        <X size={24} />
      </button>

      {error ? (
        <div className="text-center text-white p-6">
          <Camera size={48} className="mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold mb-2">Camera Access Denied</h2>
          <p className="text-white/70">Please allow camera permissions in your browser to use the AR feature.</p>
        </div>
      ) : (
        <>
          {/* Live Camera Feed */}
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* AR UI Overlay */}
          <div className="absolute inset-x-0 top-12 flex justify-center pointer-events-none">
            <div className="bg-black/40 backdrop-blur-md text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2">
              <Maximize size={16} />
              <span>Drag to position {pet.name} in your room</span>
            </div>
          </div>

          {/* Draggable Pet Image Overlay */}
          <motion.div 
            drag
            dragConstraints={{ left: -200, right: 200, top: -300, bottom: 300 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.5 }}
            className="absolute z-10 cursor-grab active:cursor-grabbing drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
          >
            <div className="relative">
              {/* Fake shadow on the floor */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-8 bg-black/40 blur-xl rounded-[100%]"></div>
              
              {/* Pet Image cutout */}
              <img 
                src={pet.image} 
                alt={pet.name} 
                className="w-64 h-64 object-cover object-top rounded-full border-4 border-white/20 relative z-10"
                style={{ 
                  WebkitMaskImage: 'radial-gradient(ellipse, black 70%, transparent 100%)',
                  maskImage: 'radial-gradient(ellipse, black 70%, transparent 100%)'
                }}
              />
            </div>
          </motion.div>

          {/* Camera Shutter Button Mock */}
          <div className="absolute bottom-12 inset-x-0 flex justify-center z-50">
            <button className="w-16 h-16 rounded-full border-4 border-white/50 p-1 flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
              <div className="w-full h-full bg-white rounded-full"></div>
            </button>
          </div>
        </>
      )}
    </div>
  )
}
