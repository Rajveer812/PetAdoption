import { motion } from 'framer-motion'
import { Heart, Home as HomeIcon, Award, Activity, TrendingUp, Users } from 'lucide-react'

export default function Impact() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="w-full h-full lg:h-screen bg-[var(--bg-base)] overflow-y-auto p-6 lg:p-12 scroll-area"
    >
      <div className="max-w-5xl mx-auto pt-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
            className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
          >
            <TrendingUp size={40} />
          </motion.div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Our Impact</h1>
          <p className="text-xl text-[var(--text-muted)] max-w-2xl mx-auto">
            Real-time analytics on how the PetHaven community is making a difference in the lives of animals every single day.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatCard title="Pets Adopted (2026)" value="1,248" icon={HomeIcon} color="bg-green-100" textColor="text-green-600" />
          <StatCard title="Meals Donated" value="45,000+" icon={Heart} color="bg-red-100" textColor="text-red-600" />
          <StatCard title="Active Volunteers" value="312" icon={Users} color="bg-purple-100" textColor="text-purple-600" />
        </div>

        {/* Charts/Data Vis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          
          <div className="bg-[var(--bg-surface)] p-8 rounded-3xl border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Adoptions by Category</h3>
              <Activity className="text-gray-400" />
            </div>
            <div className="flex items-end h-48 gap-4 justify-between">
              <Bar label="Dogs" value={80} color="bg-teal-500" />
              <Bar label="Cats" value={65} color="bg-pink-500" />
              <Bar label="Birds" value={20} color="bg-yellow-500" />
              <Bar label="Small" value={45} color="bg-blue-500" />
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] p-8 rounded-3xl border border-[var(--border-subtle)] shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Top Breeds Adopted</h3>
              <Award className="text-primary-yellow" />
            </div>
            <div className="flex flex-col gap-4">
              <ListItem rank="1" name="Golden Retriever" percent="34%" />
              <ListItem rank="2" name="Tabby Cat" percent="28%" />
              <ListItem rank="3" name="Labrador" percent="15%" />
              <ListItem rank="4" name="Siamese Cat" percent="12%" />
            </div>
          </div>

        </div>
        
        {/* Call to action */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[40px] p-10 text-center text-white shadow-2xl relative overflow-hidden mb-24 lg:mb-0">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Be Part of the Solution</h2>
            <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">Every adoption, donation, and share helps us find forever homes for animals in need.</p>
            <div className="flex justify-center gap-4">
              <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform">Donate Today</button>
            </div>
          </div>
          <Heart className="absolute -right-10 -bottom-10 text-white opacity-10 w-64 h-64" />
        </div>

      </div>
    </motion.div>
  )
}

function StatCard({ title, value, icon: Icon, color, textColor }) {
  return (
    <motion.div whileHover={{ y: -5 }} className="bg-[var(--bg-surface)] p-8 rounded-3xl border border-[var(--border-subtle)] shadow-sm flex flex-col items-center justify-center text-center">
      <div className={`w-16 h-16 ${color} ${textColor} rounded-2xl flex items-center justify-center mb-4`}>
        <Icon size={32} />
      </div>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-black text-[var(--text-main)] mb-1"
      >
        {value}
      </motion.h2>
      <p className="text-[var(--text-muted)] font-bold">{title}</p>
    </motion.div>
  )
}

function Bar({ label, value, color }) {
  return (
    <div className="flex flex-col items-center flex-1 h-full justify-end group">
      <motion.div 
        initial={{ height: 0 }} animate={{ height: `${value}%` }} transition={{ duration: 1, delay: 0.2 }}
        className={`w-full max-w-[40px] rounded-t-xl ${color} relative group-hover:brightness-110 transition-all`}
      >
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity">
          {value}%
        </span>
      </motion.div>
      <span className="text-xs font-bold mt-3 text-[var(--text-muted)]">{label}</span>
    </div>
  )
}

function ListItem({ rank, name, percent }) {
  return (
    <div className="flex items-center gap-4 bg-[var(--bg-base)] p-3 rounded-2xl border border-[var(--border-subtle)]">
      <div className="w-8 h-8 rounded-full bg-primary-yellow/20 text-primary-yellow flex items-center justify-center font-black">{rank}</div>
      <span className="font-bold flex-1">{name}</span>
      <span className="font-bold text-[var(--text-muted)]">{percent}</span>
    </div>
  )
}
