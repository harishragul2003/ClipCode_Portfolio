import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'


const typingTexts = ['We Build Websites', 'We Create Videos', 'We Grow Your Business']

const floatingShapes = [
  { size: 'w-72 h-72', color: 'bg-purple-600/20', top: '10%', left: '5%', duration: 6 },
  { size: 'w-96 h-96', color: 'bg-blue-600/20', top: '60%', right: '5%', duration: 8 },
  { size: 'w-48 h-48', color: 'bg-indigo-500/15', top: '30%', right: '20%', duration: 5 },
  { size: 'w-32 h-32', color: 'bg-violet-500/20', bottom: '15%', left: '15%', duration: 7 },
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = typingTexts[currentIndex]
    let timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45)
    } else {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % typingTexts.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, currentIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-purple-950/30 to-gray-950 pointer-events-none" />

      {floatingShapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute ${shape.size} ${shape.color} rounded-full blur-3xl pointer-events-none`}
          style={{ top: shape.top, left: shape.left, right: shape.right, bottom: shape.bottom }}
          animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: shape.duration, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          Digital Agency for Modern Brands
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-6xl md:text-8xl font-extrabold text-white mb-4 tracking-tight"
        >
          Clip
          <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
            Code
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-14 md:h-16 flex items-center justify-center mb-8"
        >
          <p className="text-2xl md:text-4xl font-semibold text-gray-200">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {displayed}
            </span>
            <span className="inline-block w-0.5 h-8 md:h-10 bg-purple-400 ml-1 animate-pulse align-middle" />
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12"
        >
          We help brands stand out with stunning websites, engaging videos,
          and strategies that actually grow your business.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.06, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold text-lg shadow-lg shadow-purple-500/30"
          >
            Get Free Demo
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 rounded-full border border-white/20 text-white font-semibold text-lg hover:bg-white/5 transition-colors"
          >
            View Our Work
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 flex flex-col items-center gap-1 text-gray-500 text-xs"
        >
          <span>Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-0.5 h-6 bg-gradient-to-b from-purple-400 to-transparent rounded-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
