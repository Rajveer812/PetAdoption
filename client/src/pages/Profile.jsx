import { motion } from 'framer-motion'
import { Award, Star, Clock, CheckCircle2, TrendingUp, Shield, Heart } from 'lucide-react'
import { useAppContext } from '../context/AppContext'

export default function Profile() {
  const { wishlist, cart } = useAppContext()

  const badges = [
    { id: 1, title: 'Early Adopter', desc: 'Joined during Beta', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10', unlocked: true },
    { id: 2, title: 'Matchmaker Pro', desc: 'Swiped on 50+ pets', icon: Heart, color: 'text-pink-500', bg: 'bg-pink-500/10', unlocked: true },
    { id: 3, title: 'Foster Hero', desc: 'Fostered a pet', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-500/10', unlocked: false },
    { id: 4, title: 'Cat Whisperer', desc: 'Adopted 2+ cats', icon: Award, color: 'text-purple-500', bg: 'bg-purple-500/10', unlocked: false },
  ]

  const adoptions = [
    { id: 101, pet: 'Max (Golden Retriever)', status: 'Vet Clearance', progress: 60, date: 'Oct 24, 2023' },
    { id: 102, pet: 'Luna (Tabby Cat)', status: 'Ready for Pickup', progress: 100, date: 'Oct 20, 2023' },
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
      className="w-full h-full flex flex-col p-6 overflow-y-auto lg:p-12 scroll-area pb-28 lg:pb-16"
    >
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      {/* User Header */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[40px] p-6 lg:p-10 mb-8 flex flex-col lg:flex-row items-center lg:items-start gap-8 shadow-sm relative overflow-hidden">
        {/* Background Graphic */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary-yellow shadow-xl">
            <img src="https://i.pravatar.cc/300?img=11" alt="User" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-primary-yellow text-white w-10 h-10 rounded-full flex items-center justify-center font-bold border-4 border-[var(--bg-surface)]">
            L3
          </div>
        </div>

        <div className="flex-1 text-center lg:text-left z-10">
          <h2 className="text-2xl font-bold mb-1">Alex Johnson</h2>
          <p className="text-[var(--text-muted)] mb-4">Level 3 Animal Lover • Joined Oct 2023</p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <div className="bg-[var(--bg-base)] px-4 py-2 rounded-2xl border border-[var(--border-subtle)] flex items-center gap-2">
              <TrendingUp size={18} className="text-primary-red" />
              <span className="font-bold">{wishlist.length}</span>
              <span className="text-xs text-[var(--text-muted)]">Wishlisted</span>
            </div>
            <div className="bg-[var(--bg-base)] px-4 py-2 rounded-2xl border border-[var(--border-subtle)] flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-500" />
              <span className="font-bold">2</span>
              <span className="text-xs text-[var(--text-muted)]">Adopted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Layout for Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        
        {/* Foster/Adoption Tracking */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[32px] p-6 lg:p-8 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Clock className="text-primary-yellow" />
            Adoption Tracker
          </h3>
          <div className="flex flex-col gap-6">
            {adoptions.map(adoption => (
              <div key={adoption.id} className="relative">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h4 className="font-bold text-lg">{adoption.pet}</h4>
                    <p className="text-sm text-[var(--text-muted)]">Status: <span className="font-semibold text-primary-yellow">{adoption.status}</span></p>
                  </div>
                  <span className="text-xs font-bold text-[var(--text-muted)]">{adoption.progress}%</span>
                </div>
                {/* Progress Bar */}
                <div className="h-3 w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} animate={{ width: `${adoption.progress}%` }} transition={{ duration: 1, delay: 0.2 }}
                    className={`h-full rounded-full ${adoption.progress === 100 ? 'bg-green-500' : 'bg-primary-yellow'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gamification Badges */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-[32px] p-6 lg:p-8 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Award className="text-primary-red" />
            Achievements
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {badges.map(badge => {
              const Icon = badge.icon
              return (
                <div key={badge.id} className={`p-4 rounded-2xl border ${badge.unlocked ? 'bg-[var(--bg-base)] border-[var(--border-subtle)]' : 'bg-gray-50 border-dashed border-gray-200 opacity-60 grayscale'} flex flex-col items-center text-center transition-all hover:scale-105`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${badge.unlocked ? badge.bg : 'bg-gray-200'}`}>
                    <Icon size={24} className={badge.unlocked ? badge.color : 'text-gray-400'} />
                  </div>
                  <h4 className="font-bold text-sm mb-1">{badge.title}</h4>
                  <p className="text-xs text-[var(--text-muted)] leading-tight">{badge.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
