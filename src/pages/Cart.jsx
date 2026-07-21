import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { Trash2, Package, Check } from 'lucide-react'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart } = useAppContext()
  const [includeStarterKit, setIncludeStarterKit] = useState(false)

  const petTotal = cart.reduce((acc, pet) => acc + parseInt(pet.price.replace('$', '')), 0)
  const starterKitPrice = 49
  const total = petTotal + (includeStarterKit && cart.length > 0 ? starterKitPrice : 0)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col p-6 overflow-y-auto lg:p-12 scroll-area"
    >
      <h1 className="text-3xl font-bold mb-6">Adoption Cart</h1>

      {cart.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
          <div className="w-24 h-24 mb-4 bg-[var(--border-subtle)] rounded-full flex items-center justify-center">
            <span className="text-4xl">🛒</span>
          </div>
          <p className="text-lg font-medium">Your cart is empty.</p>
          <p className="text-sm">Find a furry friend to adopt!</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-4">
          {cart.map((pet, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              key={pet.id} className="flex items-center gap-4 bg-[var(--bg-surface)] p-4 rounded-3xl border border-[var(--border-subtle)] shadow-sm hover:shadow-md transition-shadow"
            >
              <img src={pet.image} alt={pet.name} className="w-20 h-20 rounded-2xl object-cover" />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{pet.name}</h3>
                <p className="text-sm text-[var(--text-muted)]">{pet.breed}</p>
                <p className="font-bold text-primary-yellow mt-1">{pet.price}</p>
              </div>
              <button 
                onClick={() => removeFromCart(pet.id)}
                className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-100 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))}

          {/* Upsell Section */}
          <div 
            onClick={() => setIncludeStarterKit(!includeStarterKit)}
            className={`mt-4 p-5 rounded-3xl border-2 cursor-pointer transition-all flex items-start gap-4 ${includeStarterKit ? 'border-primary-yellow bg-primary-yellow/10' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-primary-yellow/50'}`}
          >
            <div className={`w-6 h-6 rounded-md border-2 mt-1 flex items-center justify-center transition-colors ${includeStarterKit ? 'bg-primary-yellow border-primary-yellow text-white' : 'border-[var(--text-muted)]'}`}>
              {includeStarterKit && <Check size={16} strokeWidth={3} />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h4 className="font-bold text-lg flex items-center gap-2">
                  <Package size={20} className="text-primary-yellow" />
                  Premium Starter Kit
                </h4>
                <span className="font-bold text-primary-yellow">+${starterKitPrice}</span>
              </div>
              <p className="text-sm text-[var(--text-muted)]">Includes premium food, a comfy bed, toys, and a customized collar to give your new best friend the perfect welcome home.</p>
            </div>
          </div>

          <div className="mt-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between font-bold text-xl mb-4">
              <span>Total:</span>
              <span>${total}</span>
            </div>
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary-red text-white font-bold py-4 rounded-2xl shadow-[0_8px_20px_rgba(255,59,48,0.3)] hover:scale-[1.02] transition-transform"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </motion.div>
  )
}
