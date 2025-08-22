'use client'

import { motion } from 'framer-motion'

export function PartnersCarousel() {
  // Aquí irían las imágenes reales de los proveedores
  // Las imágenes se pueden subir a Sanity y gestionar desde allí
  const partners = [
    { name: "Partner 1", logo: "🏢" },
    { name: "Partner 2", logo: "🏭" },
    { name: "Partner 3", logo: "🏪" },
    { name: "Partner 4", logo: "🏬" },
    { name: "Partner 5", logo: "🏛️" },
    { name: "Partner 6", logo: "🏢" },
    { name: "Partner 7", logo: "🏭" },
    { name: "Partner 8", logo: "🏪" },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="section-padding">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center text-primary-blue mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Nossos Parceiros
        </motion.h2>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex space-x-8"
            animate={{ x: ['0%', '-100%'] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: 'linear'
            }}
          >
            {/* First set of partners */}
            {partners.map((partner, index) => (
              <div
                key={`first-${index}`}
                className="flex-shrink-0 w-32 h-20 bg-gray-100 rounded-lg flex items-center justify-center hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-3xl">{partner.logo}</span>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {partners.map((partner, index) => (
              <div
                key={`second-${index}`}
                className="flex-shrink-0 w-32 h-20 bg-gray-100 rounded-lg flex items-center justify-center hover:shadow-lg transition-shadow duration-300"
              >
                <span className="text-3xl">{partner.logo}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600">
            * Las imágenes de los proveedores se pueden cargar y gestionar fácilmente desde el CMS de Sanity
          </p>
        </div>
      </div>
    </section>
  )
}
