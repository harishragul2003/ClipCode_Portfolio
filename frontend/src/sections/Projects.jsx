import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub, FiX } from 'react-icons/fi'
import { projects } from '../data/projects'

const tagColors = {
  'React':          'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'React.js':       'bg-blue-500/15 text-blue-300 border-blue-500/30',
  'Next.js':        'bg-gray-500/15 text-gray-200 border-gray-500/30',
  'Node.js':        'bg-green-500/15 text-green-300 border-green-500/30',
  'MongoDB':        'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Stripe':         'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Tailwind':       'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  'Tailwind CSS':   'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  'Framer Motion':  'bg-pink-500/15 text-pink-300 border-pink-500/30',
  'Python':         'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
  'TensorFlow':     'bg-orange-500/15 text-orange-300 border-orange-500/30',
  'Flask':          'bg-gray-400/15 text-gray-300 border-gray-400/30',
  'Premiere Pro':   'bg-violet-500/15 text-violet-300 border-violet-500/30',
  'After Effects':  'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  'CapCut':         'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'Chart.js':       'bg-pink-500/15 text-pink-300 border-pink-500/30',
  'Express.js':     'bg-gray-400/15 text-gray-300 border-gray-400/30',
  'MongoDB Atlas':  'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Mongo Atlas':    'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'PostgreSQL':     'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'JWT':            'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'bcryptjs':       'bg-lime-500/15 text-lime-300 border-lime-500/30',
  'Supabase':       'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Python/Flask':   'bg-green-500/15 text-green-300 border-green-500/30',
  'SQLAlchemy':     'bg-red-500/15 text-red-300 border-red-500/30',
  'HTML/CSS':       'bg-orange-500/15 text-orange-300 border-orange-500/30',
  'Bootstrap 5':    'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Font Awesome':   'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'JavaScript':     'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
}
const defaultTag = 'bg-white/10 text-gray-300 border-white/10'

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="relative py-24 px-6 bg-gray-950 overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm mb-4">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Featured{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            A selection of work we're proud of — from web apps to video content.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={cardVariants}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(project)}
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-52 overflow-hidden bg-gray-800/60">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gray-950/40 group-hover:bg-gray-950/65 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold text-sm shadow-lg">
                    <FiExternalLink /> View Project
                  </span>
                </div>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-gray-950/70 backdrop-blur-sm text-xs text-gray-300 border border-white/10">
                  {project.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="text-white font-bold text-base mb-2 group-hover:text-purple-300 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className={`px-2.5 py-0.5 rounded-full text-xs border ${tagColors[tag] || defaultTag}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/85 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl"
            >
              {/* Modal image */}
              <div className="relative h-48 overflow-hidden">
                <img
                src={selected.image}
                alt={selected.title}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent" />
                <span className="absolute top-3 left-4 px-3 py-1 rounded-full bg-gray-950/70 backdrop-blur-sm text-xs text-gray-300 border border-white/10">
                  {selected.category}
                </span>
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-950/80 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
                >
                  <FiX />
                </button>
              </div>

              {/* Modal body */}
              <div className="px-6 py-5 max-h-[60vh] overflow-y-auto">
                <h3 className="text-white font-bold text-xl mb-2">{selected.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{selected.description}</p>

                {/* Features */}
                <p className="text-white font-semibold text-sm mb-3">Features</p>
                <ul className="flex flex-col gap-2 mb-5">
                  {selected.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-gray-300 text-sm">
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <p className="text-white font-semibold text-sm mb-3">Technologies</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tags.map((tag) => (
                    <span key={tag} className={`px-3 py-1 rounded-full text-xs border ${tagColors[tag] || defaultTag}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  {selected.codeUrl && (
                    <a
                      href={selected.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/15 text-white text-sm font-semibold hover:bg-white/5 transition-colors"
                    >
                      <FiGithub /> View Code
                    </a>
                  )}
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/25"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
