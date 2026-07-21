import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { KeyRound, Mail } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/home')
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col bg-white overflow-y-auto overflow-x-hidden relative"
    >
      {/* Top Illustration Area */}
      <div className="w-full h-[45%] bg-primary-light rounded-b-[60px] flex items-center justify-center relative p-6">
        <motion.img 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
          src="/login.png" 
          alt="Pets" 
          className="w-full h-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="flex-1 px-8 pt-8 pb-12 flex flex-col">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold mb-3">Welcome</h1>
          <p className="text-gray-500 text-sm leading-relaxed max-w-[280px] mx-auto">
            With more adoptable pets than ever, we have an urgent need for pet adopters. Search for dogs.
          </p>
        </motion.div>

        <form onSubmit={handleLogin} className="flex-1 flex flex-col gap-5">
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="flex flex-col gap-2"
          >
            <label className="text-sm font-semibold ml-2">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="email" 
                placeholder="david@email.com" 
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-yellow outline-none transition-all"
                required
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="flex flex-col gap-2"
          >
            <label className="text-sm font-semibold ml-2">Password</label>
            <div className="relative">
              <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                placeholder="••••••••••••" 
                className="w-full bg-gray-50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary-yellow outline-none transition-all"
                required
              />
            </div>
          </motion.div>

          <div className="mt-auto flex items-center gap-4 pt-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex-1 bg-primary-red text-white font-semibold py-4 rounded-2xl shadow-[0_8px_20px_rgba(255,59,48,0.3)] transition-all"
            >
              Sign in
            </motion.button>
            <div className="flex gap-4">
              <motion.button type="button" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/31/Apple_logo_white.svg" className="w-6 h-6 invert opacity-80" alt="Apple" />
              </motion.button>
              <motion.button type="button" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" className="w-6 h-6" alt="Google" />
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  )
}
