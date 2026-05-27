"use client"
import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import type { FoodItem } from "@/sanity/client"

const CATEGORY_LABELS: Record<string, string> = {
  snack: "Snacks & Smårätter",
  starter: "Street – Mellanrätter",
  main: "Törst Foccacias",
  dessert: "Sött & Gött",
}

const CATEGORY_SUBTITLES: Record<string, string> = {
  main: "Foccaciabröd direkt från Wienerkonditoriet.",
}

const CATEGORY_ORDER = ["snack", "starter", "main", "dessert"]

function FoodRow({ item, index }: { item: FoodItem; index: number }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex items-start justify-between gap-4 py-4 border-b border-white/[0.08] last:border-0 -mx-3 px-3 rounded-lg hover:bg-warm/[0.04] transition-colors duration-200 cursor-default"
    >
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white mb-1">{item.name}</h4>
        {item.description && (
          <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
        )}
        {item.allergens && item.allergens.length > 0 && (
          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            {item.allergens.map((tag) => (
              <span key={tag} className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                tag === "VEG"
                  ? "text-emerald-400/80 border-emerald-400/25 bg-emerald-400/5"
                  : tag === "GF"
                  ? "text-amber-300/70 border-amber-300/25 bg-amber-300/5"
                  : "text-white/30 border-white/10"
              }`}>{tag}</span>
            ))}
          </div>
        )}
      </div>
      <span className="shrink-0 font-semibold text-warm-light tabular-nums">{item.price} kr</span>
    </motion.div>
  )
}

export default function FoodSection({ foods }: { foods: FoodItem[] }) {
  const prefersReducedMotion = useReducedMotion()
  const categories = CATEGORY_ORDER.filter((cat) => foods.some((f) => f.category === cat))
  const [active, setActive] = useState(categories[0] ?? "snack")
  const filtered = foods.filter((f) => f.category === active)

  return (
    <section id="mat" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">Husets kök</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">Mat</h2>
          <p className="text-white/55 mt-4 leading-relaxed">Enkelt och gott, lagat för att passa ett glas öl.</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                active === cat
                  ? "bg-warm text-white shadow-md shadow-warm/20"
                  : "border border-white/15 text-white/65 hover:border-warm/40 hover:text-white"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {CATEGORY_SUBTITLES[active] && (
          <p className="text-center text-white/40 text-sm italic mb-4 -mt-4">
            {CATEGORY_SUBTITLES[active]}
          </p>
        )}

        <div className="bg-warm-dark/[0.08] rounded-2xl border border-warm/10 p-6">
          {filtered.map((item, i) => (
            <FoodRow key={item._id} item={item} index={i} />
          ))}
        </div>

        <p className="text-center text-white/25 text-xs mt-5">
          Fråga oss om allergener. Anpassas till specialskost vid önskemål.
        </p>
      </div>
    </section>
  )
}
