import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-[#0F1C2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src="/maps_photo_1.jpg"
                alt="Academia Marketech instalaciones"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src =
                    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#1A2E4A]/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#2ECC71] text-[#0F1C2E] rounded-2xl p-5 shadow-xl shadow-[#2ECC71]/30">
              <div className="font-heading font-black text-3xl">5.0</div>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-500 text-sm">★</span>
                ))}
              </div>
              <div className="text-xs font-semibold mt-1 text-[#0F1C2E]/70">Google Reviews</div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#2ECC71] font-semibold text-sm tracking-widest uppercase mb-4">
              Nuestra academia
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white mb-6 leading-tight">
              Educación que abre puertas.{' '}
              <span className="text-[#2ECC71]">Habilidades que generan ingresos.</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Academia Marketech nació con una misión clara: dar a jóvenes y adultos en Panamá las herramientas técnicas y prácticas para independizarse económicamente. No vendemos teoría — vendemos transformación real.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              Nuestros egresados salen con un oficio concreto y la capacidad de ofrecer sus servicios, conseguir empleo o montar su propio negocio desde el día uno. Eso es lo que nos diferencia.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: '🎯', title: 'Enfoque práctico', desc: 'Aprendes haciendo, no leyendo' },
                { icon: '💡', title: 'Docentes reales', desc: 'Profesores con experiencia en el campo' },
                { icon: '📱', title: 'Tecnología actual', desc: 'Herramientas y técnicas modernas' },
                { icon: '🏅', title: 'Certificación', desc: 'Credencial reconocida al terminar' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-[#1A2E4A] rounded-xl p-4 border border-white/5"
                >
                  <div className="text-xl mb-2">{item.icon}</div>
                  <div className="font-semibold text-white text-sm">{item.title}</div>
                  <div className="text-white/50 text-xs mt-1">{item.desc}</div>
                </div>
              ))}
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2ECC71] hover:bg-[#27ae60] text-[#0F1C2E] font-bold px-7 py-3.5 rounded-full transition-all hover:scale-105"
            >
              Conoce más · WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
