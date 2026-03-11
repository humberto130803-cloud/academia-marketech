import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="bg-[#1A2E4A] border-y border-[#2ECC71]/20 py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {siteConfig.confianza.map((item, i) => (
            <motion.div
              key={item.texto}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center justify-center gap-3 py-3"
            >
              <span className="text-2xl">{item.icono}</span>
              <span className="text-sm font-semibold text-white/80">{item.texto}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
