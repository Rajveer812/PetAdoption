import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col p-6 lg:p-12 overflow-y-auto"
    >
      <div className="max-w-3xl mx-auto w-full">
        <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-[var(--text-main)]">About Us</h1>
        
        <div className="rounded-[40px] overflow-hidden w-full h-64 lg:h-96 mb-8 relative">
          <img src="/login.png" className="w-full h-full object-cover bg-primary-light" alt="About Hero" />
        </div>

        <div className="bg-[var(--bg-surface)] p-8 rounded-[40px] shadow-lg border border-[var(--border-subtle)] space-y-6">
          <h2 className="text-2xl font-bold text-primary-yellow">Our Mission</h2>
          <p className="text-[var(--text-muted)] leading-relaxed text-lg">
            At PetHaven, our goal is to connect loving families with pets in need of a forever home. 
            We believe that every animal deserves a second chance at happiness, and we work tirelessly 
            with local shelters to make the adoption process as smooth, transparent, and joyful as possible.
          </p>

          <h2 className="text-2xl font-bold text-primary-yellow pt-6">Why Adopt?</h2>
          <p className="text-[var(--text-muted)] leading-relaxed text-lg">
            When you adopt, you're not just saving a life; you're also making room for another animal in need. 
            Adopted pets are known to be incredibly loyal and affectionate, grateful for the love and care they receive.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
