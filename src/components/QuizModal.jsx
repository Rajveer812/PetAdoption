import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle2, XCircle, ChevronRight } from 'lucide-react'
import { useAppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

export default function QuizModal({ pet, isOpen, onClose }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(0)
  const { addToCart } = useAppContext()
  const navigate = useNavigate()

  if (!isOpen) return null

  const questions = [
    {
      title: 'Housing Situation',
      question: 'What best describes your living arrangement?',
      options: [
        { text: 'House with fenced yard', value: 100 },
        { text: 'House without yard', value: 70 },
        { text: 'Apartment/Condo', value: 50 }
      ]
    },
    {
      title: 'Time Commitment',
      question: 'How many hours will the pet be left alone daily?',
      options: [
        { text: '0-4 hours', value: 100 },
        { text: '4-8 hours', value: 70 },
        { text: '8+ hours', value: 40 }
      ]
    },
    {
      title: 'Experience',
      question: 'Have you owned a pet before?',
      options: [
        { text: 'Yes, currently have pets', value: 100 },
        { text: 'Yes, in the past', value: 80 },
        { text: 'No, first time', value: 60 }
      ]
    }
  ]

  const handleAnswer = (val) => {
    const newAnswers = { ...answers, [step]: val }
    setAnswers(newAnswers)
    
    setStep(step + 1)
    
    if (step === questions.length) {
      // Calculate final score
      const total = Object.values(newAnswers).reduce((a, b) => a + b, 0)
      const avg = Math.round(total / questions.length)
      setScore(avg)
    }
  }

  const handleComplete = () => {
    addToCart(pet)
    onClose()
    navigate('/cart')
    setTimeout(() => {
      setStep(0)
      setAnswers({})
      setScore(0)
    }, 500)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setStep(0)
      setAnswers({})
      setScore(0)
    }, 500)
  }

  const isCompatible = score >= 65

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={handleClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />
      
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-[var(--bg-surface)] w-full max-w-md rounded-[40px] shadow-2xl border border-[var(--border-subtle)] overflow-hidden flex flex-col"
      >
        <button onClick={handleClose} className="absolute top-4 right-4 p-2 bg-[var(--bg-base)] rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] z-10">
          <X size={20} />
        </button>

        <div className="p-8 flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="intro" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="text-center py-6">
                <img src={pet.image} alt={pet.name} className="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-primary-yellow/20" />
                <h2 className="text-2xl font-bold mb-3 text-[var(--text-main)]">Adopt {pet.name}</h2>
                <p className="text-[var(--text-muted)] mb-8">Before we proceed, let's take a quick 3-question quiz to ensure you and {pet.name} are a perfect match!</p>
                <button onClick={() => setStep(1)} className="w-full bg-primary-yellow text-[var(--text-main)] font-bold py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2">
                  <span>Start Match Quiz</span>
                  <ChevronRight size={20} />
                </button>
              </motion.div>
            )}

            {step > 0 && step <= questions.length && (
              <motion.div key={`q-${step}`} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="py-2">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm font-bold text-primary-red">Question {step} of {questions.length}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3].map(i => (
                      <div key={i} className={`w-8 h-2 rounded-full ${i <= step ? 'bg-primary-red' : 'bg-[var(--border-subtle)]'}`} />
                    ))}
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-2 text-[var(--text-main)]">{questions[step-1].title}</h2>
                <p className="text-[var(--text-muted)] mb-8">{questions[step-1].question}</p>
                
                <div className="flex flex-col gap-3">
                  {questions[step-1].options.map((opt, i) => (
                    <motion.button 
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      key={i} onClick={() => handleAnswer(opt.value)}
                      className="w-full text-left p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] hover:border-primary-yellow hover:bg-primary-yellow/10 transition-colors text-[var(--text-main)] font-medium"
                    >
                      {opt.text}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step > questions.length && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 12, delay: 0.2 }}
                  className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${isCompatible ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}
                >
                  {isCompatible ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
                </motion.div>
                
                <h2 className="text-3xl font-bold mb-2 text-[var(--text-main)]">
                  {isCompatible ? `${score}% Match!` : `${score}% Match`}
                </h2>
                
                <p className="text-[var(--text-muted)] mb-8">
                  {isCompatible 
                    ? `Great news! It looks like you and ${pet.name} would be very happy together. Your lifestyle is a fantastic fit.`
                    : `We're sorry, but based on your lifestyle, ${pet.name} might not be the best fit for you right now. Consider exploring other pets!`
                  }
                </p>
                
                {isCompatible ? (
                  <button onClick={handleComplete} className="w-full bg-primary-red text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_rgba(255,59,48,0.3)]">
                    Add {pet.name} to Cart
                  </button>
                ) : (
                  <button onClick={handleClose} className="w-full bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-main)] font-bold py-4 rounded-2xl hover:bg-[var(--border-subtle)] transition-colors">
                    Explore Other Pets
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  )
}
