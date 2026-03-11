import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-28 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1513258496099-48168024aec0?w=1600&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F1C2E]/95 via-[#1A2E4A]/90 to-[#0F1C2E]/95" />

      {/* Decorative circles */}
      <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-[#2ECC71]/10 blur-3xl" />
      <div className="absolute bottom-10 left-20 w-48 h-48 rounded-full bg-[#3498DB]/10 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-[#2ECC71] font-semibold text-sm tracking-widest uppercase mb-6">
            Da el primer paso
          </span>

          <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
            Tu futuro empieza{' '}
            <span className="text-[#2ECC71]">hoy.</span>
          </h2>

          <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-xl mx-auto">
            Únete a Academia Marketech y adquiere las habilidades que te dan independencia económica real. Sin excusas. Sin esperar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#2ECC71] hover:bg-[#27ae60] text-[#0F1C2E] font-black text-lg px-10 py-5 rounded-full shadow-xl shadow-[#2ECC71]/30 transition-all hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              ¡Quiero inscribirme!
            </a>
            <a
              href="tel:+50766929288"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-[#2ECC71] text-white hover:text-[#2ECC71] font-bold text-lg px-10 py-5 rounded-full transition-all"
            >
              📞 Llamar: {siteConfig.telefono}
            </a>
          </div>

          <p className="text-white/30 text-sm mt-8">
            Sin compromiso · Respuesta en minutos · Panamá
          </p>
        </motion.div>
      </div>
    </section>
  )
}
