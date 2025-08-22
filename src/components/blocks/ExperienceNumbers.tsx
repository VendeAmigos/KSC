'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export function ExperienceNumbers() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState({
    projects: 0,
    certifications: 0,
    clients: 0,
    countries: 0
  })

  const finalNumbers = {
    projects: 5000,
    certifications: 100,
    clients: 13500,
    countries: 138
  }

  useEffect(() => {
    if (isVisible) {
      const duration = 2000 // 2 seconds
      const steps = 60
      const increment = duration / steps

      const timer = setInterval(() => {
        setCounts(prevCounts => ({
          projects: Math.min(prevCounts.projects + finalNumbers.projects / steps, finalNumbers.projects),
          certifications: Math.min(prevCounts.certifications + finalNumbers.certifications / steps, finalNumbers.certifications),
          clients: Math.min(prevCounts.clients + finalNumbers.clients / steps, finalNumbers.clients),
          countries: Math.min(prevCounts.countries + finalNumbers.countries / steps, finalNumbers.countries)
        }))
      }, increment)

      setTimeout(() => clearInterval(timer), duration)
    }
  }, [isVisible])

  const stats = [
    {
      number: Math.floor(counts.projects),
      suffix: "+",
      label: "Projetos Entregues",
      color: "from-blue-500 to-blue-600",
      icon: "📊",
      description: "Soluções implementadas com sucesso"
    },
    {
      number: Math.floor(counts.certifications),
      suffix: "+",
      label: "Certificações",
      color: "from-primary-blue to-primary-blue-dark",
      icon: "🏆",
      description: "Profissionais certificados"
    },
    {
      number: Math.floor(counts.clients),
      suffix: "K+",
      label: "Clientes",
      color: "from-blue-600 to-blue-700",
      icon: "👥",
      description: "Empresas que confiam em nós"
    },
    {
      number: Math.floor(counts.countries),
      suffix: "",
      label: "Países",
      color: "from-blue-700 to-blue-800",
      icon: "🌍",
      description: "Presença global"
    }
  ]

  return (
    <section className="relative py-24 bg-primary-blue overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-pattern-dots bg-pattern opacity-10"></div>
      
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"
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
      
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 bg-white/3 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <div className="relative container-custom text-white">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
          }}
          onViewportEnter={() => setIsVisible(true)}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Nossa Experiência
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-shadow">
            Números que <span className="text-blue-200">Impressionam</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            A KSC suporta o crescimento escalável de sua empresa, garantindo sua tranquilidade e de seus clientes, quanto às entregas e qualidade dos serviços.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              viewport={{ once: true }}
            >
              {/* Main Card */}
              <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center border border-white/20 hover:bg-white/15 transition-all duration-300 group-hover:scale-105 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <motion.div
                  className="text-4xl mb-4 relative z-10"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.icon}
                </motion.div>
                
                {/* Number */}
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="text-4xl md:text-5xl font-bold mb-2 text-shadow">
                    <motion.span
                      key={stat.number}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      {stat.number.toLocaleString()}{stat.suffix}
                    </motion.span>
                  </div>
                  
                  <div className="text-lg font-semibold text-blue-200 mb-2">
                    {stat.label}
                  </div>
                  
                  <div className="text-sm text-blue-100 opacity-80">
                    {stat.description}
                  </div>
                </motion.div>

                {/* Hover Effect Ring */}
                <motion.div
                  className="absolute inset-0 border-2 border-white/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                ></motion.div>
                
                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-bl-3xl"></div>
              </div>

              {/* Floating Number Badge */}
              <motion.div
                className="absolute -top-3 -right-3 w-8 h-8 bg-white text-primary-blue rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2 + 0.5,
                  type: "spring",
                  stiffness: 200
                }}
                viewport={{ once: true }}
              >
                {index + 1}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-200 mb-6 text-lg">
            Faça parte desses números de sucesso
          </p>
          <motion.button
            className="btn-outline inline-flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Comece Agora</span>
            <motion.svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
