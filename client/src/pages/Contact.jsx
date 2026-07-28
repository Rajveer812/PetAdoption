import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col p-6 lg:p-12 overflow-y-auto"
    >
      <div className="max-w-4xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
          <p className="text-[var(--text-muted)] mb-10 text-lg">
            Have questions about the adoption process, or want to learn more about a specific pet? We're here to help!
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-yellow/20 text-primary-yellow flex items-center justify-center">
                <Mail size={24} />
              </div>
              <div>
                <p className="font-bold text-[var(--text-main)]">Email Us</p>
                <p className="text-[var(--text-muted)]">hello@pethaven.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-red/20 text-primary-red flex items-center justify-center">
                <Phone size={24} />
              </div>
              <div>
                <p className="font-bold text-[var(--text-main)]">Call Us</p>
                <p className="text-[var(--text-muted)]">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-500 flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-bold text-[var(--text-main)]">Visit Us</p>
                <p className="text-[var(--text-muted)]">3451 Washington Ave, 7.5km</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[var(--bg-surface)] p-8 rounded-[40px] shadow-xl border border-[var(--border-subtle)]">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
          <form className="flex flex-col gap-5" onSubmit={e => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold ml-2 text-[var(--text-muted)]">Full Name</label>
              <input type="text" placeholder="John Doe" className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary-yellow outline-none text-[var(--text-main)] transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold ml-2 text-[var(--text-muted)]">Email Address</label>
              <input type="email" placeholder="john@example.com" className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary-yellow outline-none text-[var(--text-main)] transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold ml-2 text-[var(--text-muted)]">Message</label>
              <textarea placeholder="How can we help you?" rows="4" className="bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-2xl py-3 px-4 focus:ring-2 focus:ring-primary-yellow outline-none text-[var(--text-main)] transition-all resize-none"></textarea>
            </div>
            <button className="mt-4 flex items-center justify-center gap-2 bg-primary-red text-white py-4 rounded-2xl font-bold shadow-lg transition-transform hover:scale-[1.02] active:scale-95">
              <span>Send Message</span>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </motion.div>
  )
}
