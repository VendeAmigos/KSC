'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export function SectorsCarousel() {
  const sectors = [
    {
      name: "EDUCAÇÃO",
      description: "Soluções tecnológicas para instituições de ensino",
      icon: "🎓",
      href: "/setores/educacao",
      color: "from-blue-500 to-blue-600",
      stats: "500+ Escolas"
    },
    {
      name: "SAÚDE",
      description: "Tecnologia aplicada ao setor de saúde",
      icon: "🏥",
      href: "/setores/saude",
      color: "from-primary-blue to-blue-700",
      stats: "200+ Hospitais"
    },
    {
      name: "JURÍDICO",
      description: "Soluções digitais para escritórios de advocacia",
      icon: "⚖️",
      href: "/setores/juridico",
      color: "from-blue-600 to-blue-800",
      stats: "1000+ Escritórios"
    },
    {
      name: "INDÚSTRIA",
      description: "Automação e digitalização industrial",
      icon: "🏭",
      href: "/setores/industria",
      color: "from-blue-700 to-primary-blue-dark",
      stats: "300+ Fábricas"
    },
    {
      name: "COMÉRCIO",
      description: "Soluções para o varejo e e-commerce",
      icon: "🛒",
      href: "/setores/comercio",
      color: "from-primary-blue-dark to-blue-900",
      stats: "2000+ Lojas"
    },
    {
      name: "GOVERNO",
      description: "Digitalização de serviços públicos",
      icon: "🏛️",
      href: "/setores/governo",
      color: "from-blue-800 to-blue-900",
      stats: "50+ Órgãos"
    }
  ]

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-blue to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-blue to-transparent"></div>
      </div>
      
      <div className="relative container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block px-6 py-2 bg-primary-blue-light rounded-full text-primary-blue font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Setores que Atendemos
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-primary-gray-800 mb-6">
            Especialistas em <span className="gradient-text">Diversos Mercados</span>
          </h2>
          
          <p className="text-xl text-primary-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nossa expertise abrange múltiplos setores, oferecendo soluções personalizadas para cada segmento
          </p>
        </motion.div>

        {/* Sectors Grid - Responsive Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {sectors.map((sector, index) => (
            <motion.div
              key={sector.name}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={sector.href}>
                <div className="relative h-80 rounded-3xl overflow-hidden cursor-pointer">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${sector.color} transition-all duration-500 group-hover:scale-110`}></div>
                  
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-pattern-dots bg-pattern opacity-20"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-8 text-white">
                    {/* Top Section */}
                    <div className="space-y-4">
                      {/* Icon */}
                      <motion.div
                        className="text-5xl group-hover:scale-110 transition-transform duration-300"
                        whileHover={{ rotate: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        {sector.icon}
                      </motion.div>
                      
                      {/* Title */}
                      <h3 className="text-2xl font-bold text-shadow group-hover:text-blue-100 transition-colors duration-300">
                        {sector.name}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-blue-100 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                        {sector.description}
                      </p>
                    </div>
                    
                    {/* Bottom Section */}
                    <div className="space-y-4">
                      {/* Stats */}
                      <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-center">
                        <span className="text-sm font-medium">{sector.stats}</span>
                      </div>
                      
                      {/* CTA Arrow */}
                      <motion.div
                        className="flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                        initial={{ x: -10 }}
                        whileHover={{ x: 0 }}
                      >
                        <span className="text-sm font-medium">Explorar setor</span>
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
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-bl-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-tr-3xl"></div>
                </div>
              </Link>
              
              {/* Floating Number */}
              <motion.div
                className="absolute -top-3 -left-3 w-10 h-10 bg-white text-primary-blue rounded-full flex items-center justify-center font-bold text-sm shadow-lg"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1 + 0.5,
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
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-primary-gray-600 mb-8 text-lg">
            Não encontrou seu setor? Entre em contato conosco
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
            <motion.button
              className="btn-primary inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Ver Todos os Setores</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
            
            <motion.button
              className="btn-secondary inline-flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Consultar Especialista</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
