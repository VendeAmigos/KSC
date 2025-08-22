'use client'

import { motion } from 'framer-motion'

export function ServicesSection() {
  const services = [
    {
      title: "Integração de Produtos/Serviços",
      description: "De nada adianta ter um excelente produto, o mais importante é resolver problemas, entregar soluções integradas ou agregadas ao mercado e a KSC nasce com esse objetivo!",
      icon: "🔗",
      gradient: "from-blue-500 to-blue-600",
      delay: 0
    },
    {
      title: "Serviços, Soluções e Treinamentos",
      description: "Com mais de 70 certificações ativas, nosso time tem a expertise necessária para solucionar problemas e capacitar a sua equipe para a nova realidade tecnológica da empresa.",
      icon: "🎓",
      gradient: "from-primary-blue to-primary-blue-dark",
      delay: 0.2
    },
    {
      title: "Soluções de Digital & Agile WorkPlace",
      description: "O conceito de um local de trabalho ágil e digital, consiste em permitir diversas otimizações físicas e tecnológicas ao seu negócio.",
      icon: "💼",
      gradient: "from-blue-600 to-blue-700",
      delay: 0.4
    }
  ]

  return (
    <section id="services-section" className="relative py-24 bg-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-gray-50 to-white"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-blue to-transparent"></div>
      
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
            className="inline-block px-6 py-2 bg-primary-blue-light rounded-full text-primary-blue font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Nossos Serviços
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary-gray-800 mb-6">
            Soluções que <span className="gradient-text">Transformam</span>
          </h2>
          <p className="text-xl text-primary-gray-600 max-w-3xl mx-auto leading-relaxed">
            Conheça as três principais vertentes que fazem da KSC uma referência em transformação digital
          </p>
        </motion.div>

        {/* Services Grid - Redesigned Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: service.delay }}
              viewport={{ once: true }}
            >
              {/* Main Card */}
              <div className="relative h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 overflow-hidden">
                {/* Background Gradient Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Icon Container */}
                <motion.div
                  className="relative mb-8"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-blue to-primary-blue-dark rounded-2xl flex items-center justify-center text-3xl text-white shadow-lg group-hover:shadow-glow transition-all duration-300">
                    {service.icon}
                  </div>
                  
                  {/* Floating Ring */}
                  <motion.div
                    className="absolute -inset-2 border-2 border-primary-blue/20 rounded-2xl"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  ></motion.div>
                </motion.div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-bold text-primary-gray-800 mb-4 group-hover:text-primary-blue transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-primary-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <motion.div
                    className="mt-6 flex items-center text-primary-blue font-medium opacity-0 group-hover:opacity-100 transition-all duration-300"
                    initial={{ x: -10 }}
                    whileHover={{ x: 0 }}
                  >
                    <span className="text-sm">Saiba mais</span>
                    <motion.svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      animate={{ x: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </motion.div>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary-blue/10 to-transparent rounded-bl-3xl"></div>
              </div>

              {/* Card Number */}
              <motion.div
                className="absolute -top-4 -left-4 w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: service.delay + 0.3 }}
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
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-primary-gray-600 mb-6">
            Quer saber como podemos transformar seu negócio?
          </p>
          <motion.button
            className="btn-primary inline-flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Entre em Contato</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
