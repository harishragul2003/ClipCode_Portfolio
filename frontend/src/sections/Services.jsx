import { motion } from 'framer-motion'
import { FiCode, FiShoppingCart, FiLayers, FiPenTool, FiVideo } from 'react-icons/fi'

const services = [
  {
    icon: FiCode,
    title: 'Web Development',
    description: 'Modern, fast, and responsive websites built with the latest technologies tailored to your brand.',
    color: 'from-purple-500 to-violet-500',
    glow: 'hover:shadow-purple-500/25',
    border: 'hover:border-purple-500/50',
  },
  {
    icon: FiShoppingCart,
    title: 'E-commerce Development',
    description: 'Powerful online stores with seamless checkout, inventory management, and payment integrations.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'hover:shadow-blue-500/25',
    border: 'hover:border-blue-500/50',
  },
  {
    icon: FiLayers,
    title: 'Full Stack Apps',
    description: 'End-to-end web applications with robust backends, scalable APIs, and polished frontends.',
    color: 'from-indigo-500 to-purple-500',
    glow: 'hover:shadow-indigo-500/25',
    border: 'hover:border-indigo-500/50',
  },
  {
    icon: FiPenTool,
    title: 'UI/UX Design',
    description: 'Intuitive and beautiful interfaces designed with user experience at the core of every decision.',
    color: 'from-pink-500 to-purple-500',
    glow: 'hover:shadow-pink-500/25',
    border: 'hover:border-pink-500/50',
  },
  {
    icon: FiVideo,
    title: 'Video Editing',
    description: 'Professional video production and editing that tells your story and captivates your audience.',
    color: 'from-violet-500 to-blue-500',
    glow: 'hover:shadow-violet-500/25',
    border: 'hover:border-violet-500/50',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
  }),
}

export default function Services() {
  return (
    <section className="relative py-24 px-6 bg-gray-950 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-4">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Our{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Everything you need to build, launch, and grow your digital presence.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
                className={`
                  group relative p-6 rounded-2xl cursor-default
                  bg-white/5 backdrop-blur-md
                  border border-white/10 ${service.border}
                  shadow-xl ${service.glow}
                  hover:shadow-2xl
                  transition-all duration-300
                `}
              >
                {/* Gradient icon bg */}
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} mb-5 shadow-lg`}>
                  <Icon className="text-white text-xl" />
                </div>

                {/* Glow overlay on hover */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />

                <h3 className="text-white font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />
              </motion.div>
            )
          })}

          {/* CTA card — fills the 6th slot in a 3-col grid */}
          <motion.div
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="relative p-6 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 backdrop-blur-md flex flex-col items-center justify-center text-center gap-4"
          >
            <p className="text-white font-bold text-lg">Have a custom project?</p>
            <p className="text-gray-400 text-sm">Let's talk about what we can build together.</p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(139,92,246,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold text-sm shadow-lg"
            >
              Get Free Demo
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
