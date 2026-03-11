import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section className="py-24 bg-[#0F1C2E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#2ECC71] font-semibold text-sm tracking-widest uppercase mb-4">
            Encuéntranos
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
            Ubicación y contacto
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {[
              {
                icon: '📍',
                title: 'Dirección',
                value: siteConfig.direccion,
                sub: 'República de Panamá',
              },
              {
                icon: '📱',
                title: 'Teléfono / WhatsApp',
                value: siteConfig.telefono,
                sub: 'Respuesta rápida por WhatsApp',
                link: siteConfig.whatsapp,
              },
              {
                icon: '🕐',
                title: 'Horario',
                value: 'Consultar disponibilidad',
                sub: 'Escríbenos para confirmar horarios actuales',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#1A2E4A] rounded-2xl p-6 flex items-start gap-5 border border-white/5 hover:border-[#2ECC71]/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-[#2ECC71]/20 flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="text-white/50 text-xs font-semibold uppercase tracking-wide mb-1">
                    {item.title}
                  </div>
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-heading font-bold text-lg text-[#2ECC71] hover:underline"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <div className="font-heading font-bold text-lg text-white">{item.value}</div>
                  )}
                  <div className="text-white/40 text-sm mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#2ECC71] hover:bg-[#27ae60] text-[#0F1C2E] font-bold py-4 rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-[#2ECC71]/20"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Enviar mensaje por WhatsApp
            </a>
          </motion.div>

          {/* Map visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl overflow-hidden min-h-[400px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80)',
              }}
            />
            <div className="absolute inset-0 bg-[#1A2E4A]/70 backdrop-blur-[1px]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-[#2ECC71] flex items-center justify-center text-3xl mb-4 shadow-lg">
                📍
              </div>
              <h3 className="font-heading font-black text-2xl text-white mb-2">
                Academia Marketech
              </h3>
              <p className="text-white/70 mb-6">{siteConfig.direccion}</p>
              <a
                href="https://maps.google.com/?q=Academia+Marketech+Panama"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#1A2E4A] font-bold px-6 py-3 rounded-full hover:bg-gray-100 transition-colors text-sm"
              >
                Abrir en Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
