import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Wand2, Calendar as CalendarIcon, CheckCircle2, RotateCcw } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, removeFromCart } = useAppContext()
  const [step, setStep] = useState(1)
  const [generatedName, setGeneratedName] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)
  const signatureRef = useRef(null)
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  // Canvas Setup
  useEffect(() => {
    if (step === 3 && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      // High DPI display support
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * 2
      canvas.height = rect.height * 2
      ctx.scale(2, 2)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#000'
      ctx.lineWidth = 4
    }
  }, [step])

  const startDrawing = (e) => {
    if (!canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    const rect = canvasRef.current.getBoundingClientRect()
    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top
    ctx.beginPath()
    ctx.moveTo(x, y)
    setIsDrawing(true)
  }

  const draw = (e) => {
    if (!isDrawing || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    const rect = canvasRef.current.getBoundingClientRect()
    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top
    ctx.lineTo(x, y)
    ctx.stroke()
    setHasSignature(true)
  }

  const stopDrawing = () => {
    if (!canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    ctx.closePath()
    setIsDrawing(false)
  }

  const clearSignature = () => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    setHasSignature(false)
  }

  const generateName = () => {
    setIsGenerating(true)
    setTimeout(() => {
      const names = ["Sir Pawsalot", "Barnaby", "Luna The Great", "Professor Fluffs", "Captain Nibbles"]
      setGeneratedName(names[Math.floor(Math.random() * names.length)])
      setIsGenerating(false)
    }, 1500)
  }

  const completeAdoption = () => {
    alert('🎉 Adoption Successful! Welcome to the PetHaven family!')
    cart.forEach(item => removeFromCart(item.id))
    navigate('/home')
  }

  if (cart.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <button onClick={() => navigate('/home')} className="bg-primary-yellow text-white px-6 py-3 rounded-xl font-bold">Go Back</button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full lg:h-screen bg-[var(--bg-base)] flex flex-col relative overflow-hidden">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] z-20">
        <button onClick={() => step > 1 ? setStep(step - 1) : navigate(-1)} className="p-2 rounded-full hover:bg-[var(--bg-base)] transition-colors">
          <ChevronLeft size={24} />
        </button>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-2 w-8 rounded-full transition-colors ${step >= i ? 'bg-primary-red' : 'bg-gray-200'}`} />
          ))}
        </div>
        <div className="w-10"></div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-y-auto overflow-x-hidden p-6 lg:p-12 pb-32">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: AI NAMING */}
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
              className="max-w-xl mx-auto flex flex-col h-full justify-center"
            >
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <Wand2 size={40} />
                </div>
                <h1 className="text-3xl font-bold mb-4">New Beginnings!</h1>
                <p className="text-[var(--text-muted)] text-lg">Would you like to give your new friend a brand new name? Our AI can suggest one based on their personality!</p>
              </div>

              <div className="bg-[var(--bg-surface)] p-8 rounded-3xl border border-[var(--border-subtle)] shadow-sm text-center mb-12">
                <div className="h-24 flex items-center justify-center">
                  {isGenerating ? (
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-primary-red rounded-full animate-bounce" />
                      <div className="w-3 h-3 bg-primary-yellow rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  ) : generatedName ? (
                    <motion.h2 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-4xl font-bold text-primary-red">
                      "{generatedName}"
                    </motion.h2>
                  ) : (
                    <span className="text-gray-400 font-medium text-lg">Click generate to see magic</span>
                  )}
                </div>
                
                <button 
                  onClick={generateName}
                  disabled={isGenerating}
                  className="mt-6 w-full py-4 rounded-2xl border-2 border-[var(--border-subtle)] font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Wand2 size={20} />
                  {generatedName ? 'Generate Another' : 'Generate Name'}
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: CALENDAR */}
          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
              className="max-w-xl mx-auto flex flex-col h-full justify-center"
            >
              <div className="text-center mb-10">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <CalendarIcon size={40} />
                </div>
                <h1 className="text-3xl font-bold mb-4">Pickup Schedule</h1>
                <p className="text-[var(--text-muted)] text-lg">Select a day to pick up your new family member from the shelter.</p>
              </div>

              <div className="bg-[var(--bg-surface)] p-6 lg:p-8 rounded-3xl border border-[var(--border-subtle)] shadow-sm">
                <div className="grid grid-cols-7 gap-2 lg:gap-4 mb-4">
                  {['S','M','T','W','T','F','S'].map(d => <div key={d} className="text-center font-bold text-gray-400">{d}</div>)}
                  {Array.from({length: 30}).map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setSelectedDate(i+1)}
                      className={`aspect-square flex items-center justify-center rounded-full font-semibold transition-all ${selectedDate === i+1 ? 'bg-primary-yellow text-white shadow-lg scale-110' : 'hover:bg-gray-100'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: SIGNATURE */}
          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
              className="max-w-xl mx-auto flex flex-col h-full justify-center"
            >
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-red-100 text-primary-red rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                  <CheckCircle2 size={40} />
                </div>
                <h1 className="text-3xl font-bold mb-4">Sign the Papers</h1>
                <p className="text-[var(--text-muted)] text-lg">By signing below, you agree to provide a loving and caring home.</p>
              </div>

              <div className="bg-[var(--bg-surface)] p-4 rounded-3xl border border-[var(--border-subtle)] shadow-sm">
                <div className="flex justify-between items-center mb-2 px-2">
                  <span className="font-bold text-sm text-gray-500">Sign Here (X)</span>
                  <button onClick={clearSignature} className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 text-xs font-bold">
                    <RotateCcw size={14} /> Clear
                  </button>
                </div>
                <div className="w-full h-48 bg-yellow-50 rounded-2xl border-2 border-dashed border-yellow-200 overflow-hidden relative touch-none cursor-crosshair">
                  <canvas 
                    ref={canvasRef}
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                    className="w-full h-full absolute inset-0 z-10"
                  />
                  <div className="absolute inset-0 flex items-center pointer-events-none opacity-20 px-8">
                    <div className="w-full border-b border-black"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Action */}
      <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)] to-transparent z-20">
        <div className="max-w-xl mx-auto">
          {step < 3 ? (
            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (step === 2 && !selectedDate) return alert('Please select a pickup date!')
                setStep(step + 1)
              }}
              className="w-full bg-primary-red text-white py-5 rounded-2xl font-bold text-lg shadow-[0_10px_20px_rgba(255,59,48,0.3)] flex items-center justify-center gap-2"
            >
              Continue <ChevronRight size={20} />
            </motion.button>
          ) : (
            <motion.button 
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (!hasSignature) return alert('Please sign the papers to complete the adoption!')
                completeAdoption()
              }}
              className="w-full bg-primary-yellow text-white py-5 rounded-2xl font-bold text-lg shadow-[0_10px_20px_rgba(251,191,36,0.3)] flex items-center justify-center gap-2"
            >
              Finalize Adoption
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}
