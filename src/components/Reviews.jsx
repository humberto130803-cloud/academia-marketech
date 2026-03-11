import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-lg">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reseñas" className="py-24 bg-[#0F1C2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#2ECC71] font-semibold text-sm tracking-widest uppercase mb-4">
            Lo que dicen nuestros estudiantes
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-4">
            Resultados reales. Historias reales.
          </h2>

          {/* Google rating badge */}
          <div className="inline-flex items-center gap-3 bg-[#1A2E4A] border border-[#2ECC71]/30 rounded-full px-6 py-3 mt-2">
            <span className="text-2xl font-black font-heading text-white">5.0</span>
            <div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-white/50 text-xs mt-0.5">en Google Maps</p>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reseñas.map((reseña, i) => (
            <motion.div
              key={reseña.nombre}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#1A2E4A] rounded-2xl p-7 border border-white/10 relative"
            >
              {/* Quote mark */}
              <div className="absolute top-5 right-6 text-5xl text-[#2ECC71]/20 font-serif leading-none">"</div>

              <Stars count={reseña.calificacion} />

              <blockquote className="text-white/80 leading-relaxed mt-4 mb-6 relative z-10">
                "{reseña.texto}"
              </blockquote>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-[#2ECC71]/20 flex items-center justify-center text-[#2ECC71] font-black font-heading text-lg">
                  {reseña.nombre.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{reseña.nombre}</div>
                  {reseña.badge && (
                    <div className="text-[#3498DB] text-xs font-medium">{reseña.badge}</div>
                  )}
                  <div className="text-white/40 text-xs">Reseña verificada de Google</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-white/50 text-sm mb-4">¿Listo para escribir tu propia historia de éxito?</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#2ECC71] hover:bg-[#27ae60] text-[#0F1C2E] font-bold px-7 py-3.5 rounded-full transition-all hover:scale-105"
          >
            ¡Empieza hoy!
          </a>
        </motion.div>
      </div>
    </section>
  )
}
