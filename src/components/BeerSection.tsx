"use client"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import type { Beer } from "@/sanity/client"

interface Props {
  beers: Beer[]
  menuImage: string | null
}

function BeerCard({ beer, index }: { beer: Beer; index: number }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative aspect-square rounded-full border border-warm/20 bg-gradient-to-br from-forest/40 via-forest/25 to-warm/[0.08] hover:border-warm/45 hover:from-forest/55 transition-all duration-300 cursor-default flex flex-col items-center justify-center text-center p-6 group overflow-hidden"
    >
      {/* Inner decorative ring */}
      <div className="absolute inset-3 rounded-full border border-warm/10 group-hover:border-warm/20 transition-colors duration-300" />

      {/* Available dot */}
      <div className="absolute top-[18%] right-[18%] w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />

      <div className="w-full flex flex-col items-center gap-1.5">
        <span className="text-[10px] font-medium text-warm-light/70 tracking-widest uppercase w-full text-center truncate">
          {beer.style}
        </span>

        <h3 className="font-serif text-xs font-medium text-white leading-snug w-full text-center">
          {beer.name}
        </h3>

        <div className="w-5 h-px bg-warm/35 my-0.5" />

        <div className="flex flex-col items-center gap-0.5 w-full">
          {beer.price && (
            <span className="text-warm-light font-semibold text-xs tabular-nums">{beer.price} kr</span>
          )}
          {beer.abv && (
            <span className="text-white/35 text-[10px]">{beer.abv}%</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function BeerSection({ beers, menuImage }: Props) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="ol" className="py-24 bg-forest/[0.35]">
      {menuImage && (
        <div className="relative w-full h-56 md:h-72 overflow-hidden mb-16">
          <Image src={menuImage} alt="Törst – öl och mat" fill className="object-cover object-center" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/65" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-3">På kran &amp; flaska</p>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold text-white drop-shadow-lg">Vår Öl</h2>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6">
        {!menuImage && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">På kran &amp; flaska</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">Vår Öl</h2>
          </motion.div>
        )}

        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-white/55 text-center max-w-lg mx-auto mb-14 leading-relaxed"
        >
          Sortimentet roterar – vi håller alltid ett brett urval av hantverksöl och klassiker.
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {beers.map((beer, i) => (
            <BeerCard key={beer._id} beer={beer} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
