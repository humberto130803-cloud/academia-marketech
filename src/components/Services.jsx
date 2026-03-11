import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  return (
    <section id="cursos" className="py-24 bg-[#1A2E4A]">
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
            Nuestros cursos
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-4">
            Elige tu camino al éxito
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Cada programa está diseñado para darte habilidades reales que puedas usar inmediatamente.
          </p>
        </motion.div>

        {/* Courses grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {siteConfig.cursos.map((curso, i) => (
            <motion.div
              key={curso.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-[#0F1C2E] rounded-2xl p-6 border border-white/10 hover:border-[#2ECC71]/40 group transition-all hover:-translate-y-1"
            >
              {curso.etiqueta && (
                <div className="absolute -top-3 left-4 bg-[#2ECC71] text-[#0F1C2E] text-xs font-black px-3 py-1 rounded-full">
                  {curso.etiqueta}
                </div>
              )}

              <div className="text-4xl mb-4">{curso.icono}</div>
              <h3 className="font-heading font-bold text-lg text-white mb-3 group-hover:text-[#2ECC71] transition-colors leading-snug">
                {curso.titulo}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">{curso.descripcion}</p>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="text-xs text-white/40">
                  Duración: <span className="text-white/60 font-semibold">{curso.duracion}</span>
                </div>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2ECC71] text-sm font-bold hover:underline"
                >
                  Info →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-[#2ECC71] to-[#3498DB] rounded-2xl p-8 text-center"
        >
          <h3 className="font-heading font-black text-2xl text-[#0F1C2E] mb-2">
            ¿No encuentras el curso que buscas?
          </h3>
          <p className="text-[#0F1C2E]/70 mb-5">
            Escríbenos por WhatsApp y te contamos todos los programas disponibles.
          </p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F1C2E] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#1A2E4A] transition-colors"
          >
            <svg className="w-5 h-5 text-[#2ECC71]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Consultar por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
