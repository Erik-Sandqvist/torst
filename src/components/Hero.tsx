"use client"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import { useState } from "react"

interface Props {
  bgImage: string | null
}

export default function Hero({ bgImage }: Props) {
  const prefersReducedMotion = useReducedMotion()
  const noMotion = { initial: { opacity: 1 }, animate: { opacity: 1 } }
  const [logoError, setLogoError] = useState(false)

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-[#0e0c09]">
      {bgImage && (
        <div className="absolute inset-0">
          <Image src={bgImage} alt="" fill priority className="object-cover object-center" />
        </div>
      )}

      {/* Lighter, warmer overlay – let the photo breathe */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/65" />
      {/* Warm amber glow from below */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(217,119,6,0.12)_0%,transparent_60%)]" />

      <div className="relative z-10 px-6 max-w-2xl mx-auto flex flex-col items-center">
        <motion.div
          {...(prefersReducedMotion ? noMotion : { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } })}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-8"
        >
          {!logoError ? (
            <Image
              src="/images/logo.png"
              alt="Törst logga"
              width={180}
              height={180}
              priority
              className="drop-shadow-[0_0_40px_rgba(217,119,6,0.5)] rounded-full"
              onError={() => setLogoError(true)}
            />
            // hello
            // hello
          ) : (
            <div className="inline-flex items-center justify-center w-28 h-28 rounded-full border-2 border-warm/50 bg-warm/10 backdrop-blur-sm">
              <span className="font-serif text-5xl font-bold text-warm-light">T</span>
            </div>
          )}
        </motion.div>

        <motion.h1
          {...(prefersReducedMotion ? noMotion : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } })}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-serif text-6xl md:text-8xl font-semibold text-white mb-4 tracking-tight drop-shadow-lg"
        >
          Törst
        </motion.h1>

        <motion.p
          {...(prefersReducedMotion ? noMotion : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } })}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-lg mx-auto leading-relaxed drop-shadow"
        >
          Din lokala ölpub i hjärtat av Jönköping. Hantverskraftat öl, huslagad mat och en plats att längta tillbaka till.
        </motion.p>

        <motion.div
          {...(prefersReducedMotion ? noMotion : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } })}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#boka" className="px-7 py-3.5 bg-warm hover:bg-warm-light text-white font-medium rounded-md transition-colors duration-200 cursor-pointer shadow-lg shadow-warm/20">
            Boka bord
          </a>
          <a href="#ol" className="px-7 py-3.5 border border-white/40 hover:border-white/80 hover:bg-white/10 text-white font-medium rounded-md transition-all duration-200 cursor-pointer backdrop-blur-sm">
            Se menyn
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs tracking-widest uppercase">Skrolla</span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="w-px h-8 bg-gradient-to-b from-warm/60 to-transparent"
        />
      </motion.div>
    </section>
  )
}
