import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Stats() {
  return (
    <section
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-[#2ECC71]/90" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#0F1C2E] mb-3">
            Resultados que hablan por sí solos
          </h2>
          <p className="text-[#0F1C2E]/70 text-lg">
            Educación práctica orientada a resultados reales
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={stat.etiqueta}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/30"
            >
              <div className="font-heading font-black text-4xl sm:text-5xl text-[#0F1C2E] mb-1">
                {stat.numero}
                <span className="text-2xl sm:text-3xl">{stat.sufijo}</span>
              </div>
              <p className="text-[#0F1C2E]/80 font-semibold text-sm mt-1">{stat.etiqueta}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
