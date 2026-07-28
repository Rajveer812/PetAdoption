import { motion } from 'framer-motion'
import { X, Box } from 'lucide-react'

export default function ModelViewerModal({ pet, isOpen, onClose }) {
  if (!isOpen) return null

  // Using public sample models to best match the pet type.
  // We use the Fox model for both since it's the closest high-quality animal model available publicly.
  const modelUrl = "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Fox/glTF-Binary/Fox.glb"

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-6">
      <button onClick={onClose} className="absolute top-6 right-6 z-50 p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-colors">
        <X size={24} />
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-full max-w-4xl h-[80vh] bg-gradient-to-tr from-gray-900 to-gray-800 rounded-[40px] border border-white/20 overflow-hidden relative shadow-2xl flex flex-col"
      >
        <div className="p-6 absolute top-0 inset-x-0 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none">
          <h2 className="text-white text-2xl font-bold flex items-center gap-2">
            <Box className="text-primary-yellow" />
            <span>3D Viewer: {pet.category === 'dogs' ? 'Canine Match' : 'Feline Match'}</span>
          </h2>
          <p className="text-white/70">Showing a generic {pet.category === 'dogs' ? 'Canine (Fox)' : 'Cat proxy'} model. Drag to rotate, scroll to zoom.</p>
        </div>

        <div className="flex-1 w-full h-full relative cursor-move">
          <model-viewer
            src={modelUrl}
            camera-controls
            auto-rotate
            shadow-intensity="1"
            environment-image="neutral"
            style={{ width: '100%', height: '100%', outline: 'none' }}
          ></model-viewer>
        </div>
      </motion.div>
    </div>
  )
}
