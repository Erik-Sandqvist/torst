"use client"
import AnimatedSection from "./AnimatedSection"

export default function MapSection() {
  return (
    <section id="hitta-oss" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">
            Var vi finns
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">
            Hitta oss
          </h2>
          <p className="text-white/45 mt-4">Borgmästargränd 5, Jönköping</p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div
            className="relative rounded-2xl overflow-hidden border border-white/[0.08]"
            style={{ height: "420px" }}
          >
            <iframe
              src="https://maps.google.com/maps?q=Borgmästargränd+5,+Jönköping,+Sweden&output=embed&z=16"
              width="100%"
              height="100%"
              style={{
                border: 0,
                filter: "invert(90%) hue-rotate(180deg) saturate(0.8)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Törst – Borgmästargränd 5, Jönköping"
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/55 text-sm">
            <div className="flex items-center gap-2">
              <svg
                className="w-4 h-4 text-warm-light shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span>Borgmästargränd 5, 553 20 Jönköping</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
