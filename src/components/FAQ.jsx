import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function FAQItem({ pregunta, respuesta, isOpen, onClick }) {
  return (
    <div
      className={`border-b border-white/10 last:border-0`}
    >
      <button
        onClick={onClick}
        className="w-full text-left py-5 flex items-center justify-between gap-4 group"
      >
        <span className={`font-semibold text-base transition-colors ${isOpen ? 'text-[#2ECC71]' : 'text-white group-hover:text-[#2ECC71]'}`}>
          {pregunta}
        </span>
        <span
          className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center border transition-all ${
            isOpen
              ? 'border-[#2ECC71] text-[#2ECC71] rotate-45'
              : 'border-white/20 text-white/50 group-hover:border-[#2ECC71] group-hover:text-[#2ECC71]'
          }`}
        >
          +
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-white/60 leading-relaxed">{respuesta}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <section id="faq" className="py-24 bg-[#1A2E4A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-[#2ECC71] font-semibold text-sm tracking-widest uppercase mb-4">
            Preguntas frecuentes
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
            Resolvemos tus dudas
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0F1C2E] rounded-2xl px-6 sm:px-8"
        >
          {siteConfig.faq.map((item, i) => (
            <FAQItem
              key={item.pregunta}
              pregunta={item.pregunta}
              respuesta={item.respuesta}
              isOpen={openIdx === i}
              onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-10"
        >
          <p className="text-white/50 mb-4">¿Tienes más preguntas? Estamos para ayudarte.</p>
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71] hover:text-[#0F1C2E] font-bold px-7 py-3.5 rounded-full transition-all"
          >
            Escríbenos por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
