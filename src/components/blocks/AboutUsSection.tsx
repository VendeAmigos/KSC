'use client'

import { motion } from 'framer-motion'

export function AboutUsSection() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-white via-primary-gray-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-blue/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-primary-blue/3 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Main Content */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Section Tag */}
            <motion.div
              className="inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="px-4 py-2 bg-primary-blue text-white text-sm font-medium rounded-full">
                Sobre Nós
              </span>
            </motion.div>

            {/* Main Title */}
            <div className="space-y-4">
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-primary-gray-800 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                Temos a <span className="gradient-text">solução</span> que você precisa
              </motion.h2>
              
              <motion.div
                className="w-20 h-1 bg-gradient-to-r from-primary-blue to-primary-blue-dark rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                viewport={{ once: true }}
              ></motion.div>
            </div>

            {/* Description */}
            <motion.p
              className="text-lg text-primary-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <span className="font-semibold text-primary-blue">KSC – Katun Solution Center</span> é a divisão de serviços da Katun Brasil, cujo atende toda a necessidade do mercado de MPS tradicional e as suas novas vertentes. A associação com parceiros experientes e consolidados no âmbito tecnológico e digital, faz da KSC, uma empresa preparada para lidar com as demandas do futuro.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary-blue">+15</div>
                <div className="text-sm text-primary-gray-600">Anos de Experiência</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-primary-blue">100%</div>
                <div className="text-sm text-primary-gray-600">Focados no Cliente</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Center Column - Main Visual */}
          <motion.div
            className="lg:col-span-4 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              {/* Main Image Container */}
              <motion.div
                className="relative bg-gradient-to-br from-primary-blue to-primary-blue-dark rounded-3xl h-80 flex items-center justify-center overflow-hidden"
                whileHover={{ scale: 1.02, rotate: 1 }}
                transition={{ duration: 0.3 }}
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-pattern-dots bg-pattern opacity-20"></div>
                
                {/* Icon */}
                <motion.div
                  className="relative z-10 text-8xl"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  🏢
                </motion.div>
                
                {/* Floating Elements */}
                <motion.div
                  className="absolute top-6 right-6 w-8 h-8 bg-white/20 rounded-full"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                ></motion.div>
                <motion.div
                  className="absolute bottom-8 left-8 w-6 h-6 bg-white/30 rounded-full"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                ></motion.div>
              </motion.div>

              {/* Decorative Ring */}
              <motion.div
                className="absolute -inset-4 border-2 border-primary-blue/20 rounded-3xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              ></motion.div>
            </div>
          </motion.div>

          {/* Right Column - Team Info */}
          <motion.div
            className="lg:col-span-3 space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* Team Image */}
            <motion.div
              className="relative bg-gradient-to-br from-primary-gray-100 to-primary-gray-200 rounded-2xl h-48 flex items-center justify-center overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="text-6xl group-hover:scale-110 transition-transform duration-300"
                animate={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                👥
              </motion.div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-primary-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.div>

            {/* Team Description Card */}
            <motion.div
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Background Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-blue to-primary-blue-dark"></div>
              
              <h4 className="text-xl font-bold text-primary-blue mb-3 flex items-center">
                <span className="w-2 h-2 bg-primary-blue rounded-full mr-3"></span>
                Equipe Profissional
              </h4>
              <p className="text-primary-gray-600 text-sm leading-relaxed">
                Dispomos de uma equipe com vasta experiência profissional em tecnologia, definitivamente preparada para a nova era e transformação digital.
              </p>
              
              {/* CTA Link */}
              <motion.div
                className="mt-4 flex items-center text-primary-blue text-sm font-medium cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <span>Conheça nosso time</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
