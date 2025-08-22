'use client'

import { motion } from 'framer-motion'

export function VetoresSection() {
  const vetores = [
    {
      title: "FLEET",
      description: "Coleta de contadores, suprimentos, peças, logística, controle de estoque e faturamento.",
      backgroundImage: "🚛",
      features: ["Logística Inteligente", "Controle de Estoque", "Faturamento Automático"],
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "CONTROL",
      description: "Muito além da bilhetagem, habilitar a impressão, impressão em nuvem, conceito 3A, LGPD e digitalização avançada.",
      backgroundImage: "🎛️",
      features: ["Impressão em Nuvem", "Controle 3A", "Conformidade LGPD"],
      color: "from-primary-blue to-blue-700"
    },
    {
      title: "KNOWLEDGE",
      description: "Treinamentos & Consultorias visando a transformação digital da sua empresa.",
      backgroundImage: "📚",
      features: ["Treinamentos", "Consultorias", "Transformação Digital"],
      color: "from-blue-600 to-blue-800"
    },
    {
      title: "HARDWARE",
      description: "Toda a infraestrutura necessária para um projeto de tecnologia, desde totens de automação, leitores de aproximação ou biometria, projetores, telas interativas.",
      backgroundImage: "💻",
      features: ["Totens Automação", "Biometria", "Telas Interativas"],
      color: "from-blue-700 to-primary-blue-dark"
    },
    {
      title: "DIGITAL",
      description: "Tudo que você precisa para uma jornada digital, smartwork, smartoffice. Evolução do GED para um trabalho mais conectado e colaborativo.",
      backgroundImage: "🌐",
      features: ["SmartWork", "SmartOffice", "Colaboração"],
      color: "from-primary-blue-dark to-blue-900"
    }
  ]

  return (
    <section className="relative py-24 bg-gradient-to-br from-white via-primary-blue-light to-white overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        {/* Animated Background Shapes */}
        <motion.div
          className="absolute top-1/4 left-8 w-32 h-32 bg-primary-blue/5 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -10, 0]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-12 w-40 h-40 bg-blue-400/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{ 
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="relative container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block px-8 py-3 bg-white rounded-full text-primary-blue font-semibold mb-6 shadow-lg border border-primary-blue/10"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            🚀 Nossos Vetores
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-primary-gray-800 mb-6">
            Impulsionando sua <span className="gradient-text">Transformação</span>
          </h2>
          
          <p className="text-xl text-primary-gray-600 max-w-4xl mx-auto leading-relaxed">
            Entenda os vetores que fazem a KSC impulsionar todo e qualquer projeto transformador através de soluções integradas e inovadoras
          </p>
        </motion.div>

        {/* Vetores Grid - Staggered Layout */}
        <div className="space-y-8">
          {/* First Row - 2 items */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {vetores.slice(0, 2).map((vetor, index) => (
              <VetorCard key={vetor.title} vetor={vetor} index={index} />
            ))}
          </div>
          
          {/* Second Row - 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {vetores.slice(2).map((vetor, index) => (
              <VetorCard key={vetor.title} vetor={vetor} index={index + 2} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-primary-blue/10 max-w-5xl mx-auto">
            <h3 className="text-3xl font-bold text-primary-gray-800 mb-4">
              Pronto para Acelerar seu Negócio?
            </h3>
            <p className="text-primary-gray-600 mb-8 text-lg">
              Descubra como nossos vetores podem transformar sua empresa em uma organização digital de alta performance
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
              <motion.button
                className="btn-primary inline-flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Conhecer Soluções</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.button>
              
              <motion.button
                className="btn-secondary inline-flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Falar com Consultor</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Componente para cada card de vetor
function VetorCard({ vetor, index }: { vetor: any; index: number }) {
  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      viewport={{ once: true }}
    >
      <div className="relative h-auto min-h-[400px] bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
        {/* Background Gradient Header */}
        <div className={`relative h-32 bg-gradient-to-br ${vetor.color} overflow-hidden`}>
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-pattern-dots bg-pattern opacity-20"></div>
          
          {/* Floating Icon */}
          <motion.div
            className="absolute top-4 right-4 text-4xl opacity-80"
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {vetor.backgroundImage}
          </motion.div>
          
          {/* Title */}
          <div className="absolute bottom-4 left-6">
            <h3 className="text-2xl font-bold text-white text-shadow">
              {vetor.title}
            </h3>
          </div>
          
          {/* Corner Accent */}
          <div className="absolute top-0 left-0 w-20 h-20 bg-white/10 rounded-br-3xl"></div>
        </div>
        
        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="text-primary-gray-700 leading-relaxed">
            {vetor.description}
          </p>
          
          {/* Features */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-primary-blue uppercase tracking-wide">
              Principais Features
            </h4>
            <div className="space-y-2">
              {vetor.features.map((feature: string, featureIndex: number) => (
                <motion.div
                  key={feature}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + featureIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${vetor.color}`}></div>
                  <span className="text-sm text-primary-gray-600">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* CTA */}
          <motion.div
            className="pt-4 border-t border-gray-100"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <button className={`w-full py-3 rounded-xl bg-gradient-to-r ${vetor.color} text-white font-medium hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100`}>
              Explorar {vetor.title}
            </button>
          </motion.div>
        </div>
        
        {/* Hover Border */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-blue/20 rounded-3xl transition-colors duration-300"></div>
      </div>
      
      {/* Floating Number */}
      <motion.div
        className="absolute -top-3 -left-3 w-10 h-10 bg-white text-primary-blue rounded-full flex items-center justify-center font-bold text-sm shadow-lg border-2 border-primary-blue-light"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        transition={{ 
          duration: 0.6, 
          delay: index * 0.15 + 0.3,
          type: "spring",
          stiffness: 200
        }}
        viewport={{ once: true }}
      >
        {index + 1}
      </motion.div>
    </motion.div>
  )
}
