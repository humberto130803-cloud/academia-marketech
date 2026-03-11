import { siteConfig } from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#080F1A] pt-12 pb-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#2ECC71] flex items-center justify-center text-[#0F1C2E] font-black text-lg font-heading">
                A
              </div>
              <span className="font-heading font-black text-white text-lg">
                Academia<span className="text-[#2ECC71]">Marketech</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Centro educativo técnico y vocacional en Panamá. Formación práctica para el mundo real.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <span className="text-white/40 text-xs">5.0 en Google</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wide">
              Navegación
            </h4>
            <ul className="space-y-2">
              {[
                { href: '#cursos', label: 'Cursos' },
                { href: '#nosotros', label: 'Nosotros' },
                { href: '#reseñas', label: 'Reseñas' },
                { href: '#faq', label: 'Preguntas frecuentes' },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/50 hover:text-[#2ECC71] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4 text-sm uppercase tracking-wide">
              Contacto
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[#2ECC71] text-sm mt-0.5">📍</span>
                <span className="text-white/50 text-sm">{siteConfig.direccion}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#2ECC71] text-sm">📱</span>
                <a href="tel:+50766929288" className="text-white/50 hover:text-white text-sm transition-colors">
                  {siteConfig.telefono}
                </a>
              </div>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2ECC71]/20 hover:bg-[#2ECC71]/30 text-[#2ECC71] font-semibold text-sm px-4 py-2 rounded-lg mt-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {year} Academia Marketech. Todos los derechos reservados.
          </p>
          <p className="text-white/30 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3498DB] hover:text-[#2ECC71] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
