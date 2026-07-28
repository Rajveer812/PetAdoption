import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

export default function PetChatbot({ pet }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: `Woof! I'm ${pet.name}. Ask me anything about my personality!`, isBot: true }
  ])
  const [input, setInput] = useState('')

  const getAIResponse = (input, pet) => {
    const query = input.toLowerCase()
    
    // Core pet attributes mapped to bot personality
    const isDog = pet.category === 'dogs'
    const energyLevel = isDog ? 'high energy' : 'low energy'

    if (query.includes('food') || query.includes('eat') || query.includes('feed')) {
      return isDog 
        ? `As a ${pet.breed}, I need a balanced diet to keep my ${energyLevel} up! I love crunchy kibble, some wet food mixed in, and definitely peanut butter treats!` 
        : `I'm a bit particular. I prefer high-protein wet food and the occasional crunchy treat. Tuna is my absolute favorite!`
    }
    
    if (query.includes('play') || query.includes('toy') || query.includes('exercise')) {
      return isDog
        ? `I have so much energy! Being a ${pet.age} old dog, I need at least an hour of daily walks. Fetch and tug-of-war are the best!`
        : `I love interactive laser pointers and feather wands! Since I'm ${pet.age} old, I also appreciate lots of naps in a sunny window after playing.`
    }

    if (query.includes('sleep') || query.includes('bed') || query.includes('night')) {
      return isDog
        ? `I love sleeping right at the foot of your bed or on a big comfy orthopedic dog bed.`
        : `I can sleep anywhere! But a warm pile of fresh laundry or a cat tree by the window is ideal.`
    }

    if (query.includes('bark') || query.includes('loud') || query.includes('noise')) {
      return isDog
        ? `I might bark if the doorbell rings, but otherwise I'm a good boy!`
        : `I meow when I want food, but otherwise I just purr.`
    }

    return `Woof! Well, I'm just a happy ${pet.breed} looking for my forever home. I'd love to meet you!`
  }

  const handleSend = () => {
    if (!input.trim()) return

    const newMsg = { id: Date.now(), text: input, isBot: false }
    setMessages(prev => [...prev, newMsg])
    setInput('')

    setTimeout(() => {
      const reply = getAIResponse(input, pet)
      setMessages(prev => [...prev, { id: Date.now(), text: reply, isBot: true }])
    }, 1000)
  }

  return (
    <>
      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`absolute bottom-24 lg:bottom-10 right-6 w-14 h-14 bg-blue-500 rounded-full text-white flex items-center justify-center shadow-xl shadow-blue-500/30 z-[90] ${isOpen ? 'hidden' : 'flex'}`}
      >
        <MessageCircle size={28} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-24 lg:bottom-10 right-6 w-80 h-96 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-3xl shadow-2xl z-[100] flex flex-col overflow-hidden"
          >
            <div className="bg-blue-500 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <img src={pet.image} className="w-8 h-8 rounded-full border border-white/30 object-cover" />
                <span className="font-bold">Chat with {pet.name}</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-blue-600 p-1 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
              {messages.map(m => (
                <div key={m.id} className={`max-w-[80%] rounded-2xl p-3 text-sm ${m.isBot ? 'bg-[var(--bg-base)] self-start border border-[var(--border-subtle)] text-[var(--text-main)]' : 'bg-blue-500 text-white self-end'}`}>
                  {m.text}
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-[var(--border-subtle)] bg-[var(--bg-base)] flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask something..."
                className="flex-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-full px-4 py-2 outline-none text-sm text-[var(--text-main)]"
              />
              <button onClick={handleSend} className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full hover:bg-blue-600 transition-colors">
                <Send size={16} className="ml-1" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
