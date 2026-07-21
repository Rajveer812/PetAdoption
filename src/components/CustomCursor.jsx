import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
      
      // Check if hovering over clickable or scrollable elements
      const target = e.target
      const isClickable = target.closest('button, a, input, [role="button"]')
      const isScrollArea = target.closest('.scroll-area')
      
      setIsHovering(!!isClickable)
      setIsScrolling(!!isScrollArea)
    }

    let scrollTimeout
    const handleScroll = () => {
      setIsScrolling(true)
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
      }, 300)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll, true)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll, true)
      clearTimeout(scrollTimeout)
    }
  }, [])

  // Hide default cursor globally
  useEffect(() => {
    document.body.style.cursor = 'none'
    const iter = document.querySelectorAll('button, a, input, [role="button"]')
    iter.forEach(el => {
       el.style.cursor = 'none'
    })
    return () => {
      document.body.style.cursor = 'auto'
      iter.forEach(el => {
        el.style.cursor = 'auto'
      })
    }
  })

  // Determine cursor variant
  let variant = 'default'
  if (isHovering) variant = 'hover'
  if (isScrolling) variant = 'scroll'

  const variants = {
    default: {
      width: 24,
      height: 24,
      x: mousePos.x - 12,
      y: mousePos.y - 12,
      backgroundColor: 'rgba(255, 199, 44, 0.5)', // yellow tint
      border: '2px solid #ffc72c',
      mixBlendMode: 'normal'
    },
    hover: {
      width: 48,
      height: 48,
      x: mousePos.x - 24,
      y: mousePos.y - 24,
      backgroundColor: 'rgba(255, 199, 44, 0.2)',
      border: '2px solid #ffc72c',
      mixBlendMode: 'multiply'
    },
    scroll: {
      width: 36,
      height: 64,
      x: mousePos.x - 18,
      y: mousePos.y - 32,
      backgroundColor: 'rgba(255, 59, 48, 0.3)', // red tint for scroll
      border: '2px solid #ff3b30',
      borderRadius: '24px',
      mixBlendMode: 'normal'
    }
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        variants={variants}
        animate={variant}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      >
        {isScrolling && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-3 bg-red-500 rounded-full animate-bounce" />
          </div>
        )}
      </motion.div>
      <div 
        className="fixed top-0 left-0 w-2 h-2 bg-primary-yellow rounded-full pointer-events-none z-[10000]"
        style={{
          transform: `translate(${mousePos.x - 4}px, ${mousePos.y - 4}px)`
        }}
      />
    </>
  )
}
