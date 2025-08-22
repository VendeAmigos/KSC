'use client'

import { motion } from 'framer-motion'

export function HowWeWorkSection() {
  const workItems = [
    {
      title: "Protagonistas",
      description: "Potencialize os departamentos e otimize os processos da sua empresa conosco. Tenha colaboradores protagonistas à frente de cada função.",
      icon: "👥",
      color: "from-blue-500 to-blue-600",
      stats: "95% satisfação"
    },
    {
      title: "Infra & Softwares",
      description: "Notebooks, servidores, suprimentos, peças, dispositivos etc. A KSC dispõe da expertise necessária e excelentes parcerias para transformar toda a estrutura sua empresa.",
      icon: "💻",
      color: "from-primary-blue to-blue-700",
      stats: "99.9% uptime"
    },
    {
      title: "Cloud",
      description: "Com as soluções em nuvem da KSC, otimizamos a sua empresa virtualmente permitindo acessibilidade com segurança a qualquer hora, lugar ou dispositivo.",
      icon: "☁️",
      color: "from-blue-600 to-blue-800",
      stats: "24/7 disponível"
    },
    {
      title: "Serviços",
      description: "Gatilhos e fluxos inteligentes, soluções open-source, segurança de ambiente, OCR, scanning, treinamentos, consultorias etc. Independente do desafio, a KSC tem a solução para o seu negócio!",
      icon: "🛠️",
      color: "from-blue-700 to-primary-blue-dark",
      stats: "500+ projetos"
    }
  ]

  return (
    <section className="relative py-24 bg-gradient-to-br from-white via-gray-50 to-primary-blue-light overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 right-16 w-20 h-20 bg-primary-blue/10 rounded-full blur-xl"
          animate={{ 
            y: [0, -30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 left-20 w-16 h-16 bg-blue-400/15 rounded-full blur-lg"
          animate={{ 
            x: [0, 20, 0],
            y: [0, -15, 0]
          }}
          transition={{ 
            duration: 8,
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
            🚀 Nossa Abordagem
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-primary-gray-800 mb-6">
            Como <span className="gradient-text">Trabalhamos</span>
          </h2>
          
          <p className="text-xl text-primary-gray-600 max-w-3xl mx-auto leading-relaxed mb-4">
            A KSC entrega soluções completas e integradas para transformar sua empresa
          </p>
          
          <p className="text-lg text-primary-blue font-medium">
            4 pilares fundamentais para o sucesso do seu negócio
          </p>
        </motion.div>

        {/* Work Items Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {workItems.map((item, index) => (
            <motion.div
              key={item.title}
              className="group relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-gray-100">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center space-x-4 mb-6">
                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl text-white shadow-lg`}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 5
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {item.icon}
                    </motion.div>
                    
                    {/* Title and Stats */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-primary-gray-800 group-hover:text-primary-blue transition-colors duration-300 mb-1">
                        {item.title}
                      </h3>
                      <motion.div
                        className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${item.color} text-white font-medium text-sm`}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {item.stats}
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-primary-gray-700 leading-relaxed mb-6">
                    {item.description}
                  </p>
                  
                  {/* Features/Benefits */}
                  <div className="space-y-3 mb-6">
                    {getFeatures(item.title).map((feature, featureIndex) => (
                      <motion.div
                        key={feature}
                        className="flex items-center space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`}></div>
                        <span className="text-sm text-primary-gray-600">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* CTA */}
                  <motion.button
                    className={`w-full py-3 rounded-xl bg-gradient-to-r ${item.color} text-white font-medium hover:shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Explorar {item.title}
                  </motion.button>
                </div>
                
                {/* Hover Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-blue/20 rounded-3xl transition-colors duration-300"></div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-primary-blue/5 to-transparent rounded-bl-3xl rounded-tr-3xl"></div>
              </div>
              
              {/* Floating Number */}
              <motion.div
                className="absolute -top-3 -left-3 w-10 h-10 bg-white text-primary-blue rounded-full flex items-center justify-center font-bold text-sm shadow-lg border-2 border-primary-blue-light"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2 + 0.3,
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

        {/* Process Flow Visualization */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-primary-gray-800 mb-8">
              Processo Integrado de Transformação
            </h3>
            
            {/* Flow Steps */}
            <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 md:space-x-6">
              {workItems.map((item, index) => (
                <div key={item.title} className="flex flex-col items-center text-center">
                  <motion.div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl text-white shadow-lg mb-3`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {item.icon}
                  </motion.div>
                  <h4 className="font-semibold text-primary-gray-800 text-sm">
                    {item.title}
                  </h4>
                  
                  {/* Arrow */}
                  {index < workItems.length - 1 && (
                    <motion.div
                      className="hidden md:block absolute mt-8 ml-16"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      <svg className="w-8 h-8 text-primary-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Bottom CTA */}
            <div className="text-center mt-12">
              <p className="text-primary-gray-600 mb-6 text-lg">
                Pronto para começar sua transformação digital?
              </p>
              
              <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
                <motion.button
                  className="btn-primary inline-flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Iniciar Projeto</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </motion.button>
                
                <motion.button
                  className="btn-secondary inline-flex items-center space-x-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Conversar com Especialista</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Helper function to get features for each work item
function getFeatures(title: string): string[] {
  const features: { [key: string]: string[] } = {
    "Protagonistas": [
      "Capacitação contínua de equipes",
      "Gestão de performance",
      "Cultura de inovação"
    ],
    "Infra & Softwares": [
      "Hardware de última geração",
      "Software licenciado",
      "Suporte técnico especializado"
    ],
    "Cloud": [
      "Segurança avançada",
      "Escalabilidade automática",
      "Backup contínuo"
    ],
    "Serviços": [
      "Consultoria personalizada",
      "Implementação ágil",
      "Suporte 24/7"
    ]
  }
  return features[title] || []
}
