import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlay, FiX, FiClock } from 'react-icons/fi'
import { videos } from '../data/videos'

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function VideoShowcase() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="relative py-24 px-6 bg-gray-950 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-4">
            Video Work
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Video{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Showcase
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Stories told through motion — promos, reels, and brand films.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, i) => (
            <motion.div
              key={video.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              onClick={() => setSelected(video)}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 cursor-pointer hover:border-white/20 transition-colors duration-300"
            >
              {/* Thumbnail with zoom */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gray-950/40 group-hover:bg-gray-950/60 transition-colors duration-300" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-xl group-hover:bg-purple-500/80 group-hover:border-purple-400 transition-colors duration-300"
                  >
                    <FiPlay className="text-white text-xl ml-1" />
                  </motion.div>
                </div>

                {/* Duration badge */}
                <span className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-gray-950/70 backdrop-blur-sm text-xs text-gray-300 border border-white/10">
                  <FiClock className="text-xs" /> {video.duration}
                </span>

                {/* Category badge */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gray-950/70 backdrop-blur-sm text-xs text-gray-300 border border-white/10">
                  {video.category}
                </span>
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm group-hover:text-purple-300 transition-colors duration-200">
                  {video.title}
                </h3>
              </div>

              {/* Bottom glow */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/90 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl"
            >
              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-gray-950/80 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
              >
                <FiX />
              </button>

              {/* Video iframe */}
              <div className="aspect-video w-full">
                <iframe
                  src={`${selected.videoUrl}?autoplay=1`}
                  title={selected.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>

              {/* Modal footer */}
              <div className="px-5 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-white font-bold text-base">{selected.title}</h3>
                  <span className="text-gray-400 text-sm">{selected.category}</span>
                </div>
                <span className="flex items-center gap-1 text-gray-400 text-sm">
                  <FiClock /> {selected.duration}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
