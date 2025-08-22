'use client'

import { motion } from 'framer-motion'

export function WelcomeBanner() {
  const scrollToNextSection = () => {
    const nextSection = document.getElementById('services-section')
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const floatingElements = [
    { id: 1, size: 'w-8 h-8', delay: 0, x: '10%', y: '20%' },
    { id: 2, size: 'w-12 h-12', delay: 1, x: '80%', y: '15%' },
    { id: 3, size: 'w-6 h-6', delay: 2, x: '90%', y: '70%' },
    { id: 4, size: 'w-10 h-10', delay: 0.5, x: '15%', y: '80%' },
    { id: 5, size: 'w-4 h-4', delay: 1.5, x: '70%', y: '30%' },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-blue via-primary-blue-dark to-primary-blue"></div>
      
      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-pattern-dots bg-pattern"></div>
      </div>
      
      {/* Floating Elements */}
      {floatingElements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute ${element.size} bg-white/20 rounded-full backdrop-blur-sm`}
          style={{ left: element.x, top: element.y }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4 + element.delay,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut"
          }}
        />
      ))}
      
      {/* Large Background Shape */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center container-custom text-white">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Main Title with Staggered Animation */}
          <div className="space-y-4">
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <span className="block text-shadow">BEM VINDO</span>
              <motion.span
                className="block bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                À KSC!
              </motion.span>
            </motion.h1>
          </div>
          
          {/* Subtitle with Typewriter Effect */}
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-blue-100 leading-relaxed font-light">
              Expertise, tecnologia e inteligência a favor da{' '}
              <span className="font-semibold text-white">transformação digital</span>{' '}
              a favor do MPS.
            </p>
          </motion.div>
          
          {/* CTA Button with Hover Effects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.6 }}
            className="pt-8"
          >
            <motion.button
              onClick={scrollToNextSection}
              className="group relative overflow-hidden bg-white text-primary-blue px-12 py-5 rounded-full text-lg font-semibold shadow-lg transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(255,255,255,0.3)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center space-x-3">
                <span>Conheça a KSC</span>
                <motion.svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </span>
              
              {/* Button Background Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm font-medium">Scroll</span>
          <motion.svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </motion.svg>
        </div>
      </motion.div>
      
      {/* Curved Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" className="w-full h-20 text-white">
          <path
            fill="currentColor"
            d="M0,100 C200,20 400,0 600,30 C800,60 1000,40 1200,20 C1300,10 1400,0 1440,0 L1440,100 Z"
          />
        </svg>
      </div>
    </section>
  )
}
