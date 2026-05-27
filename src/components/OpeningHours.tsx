"use client"
import AnimatedSection from "./AnimatedSection"

const HOURS = [
  { day: "Måndag", hours: "Stängt", closed: true },
  { day: "Tisdag", hours: "16:00 – 23:00", closed: false },
  { day: "Onsdag", hours: "16:00 – 23:00", closed: false },
  { day: "Torsdag", hours: "16:00 – 23:00", closed: false },
  { day: "Fredag", hours: "15:00 – 00:00", closed: false },
  { day: "Lördag", hours: "13:00 – 00:00", closed: false },
  { day: "Söndag", hours: "Stängt", closed: true },
]

function getTodayIndex() {
  const d = new Date().getDay()
  return d === 0 ? 6 : d - 1
}

export default function OpeningHours() {
  const todayIndex = getTodayIndex()

  return (
    <section id="oppettider" className="py-24 px-6 bg-warm-dark/[0.06]">
      <div className="max-w-lg mx-auto">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">
              När vi är öppna
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">Öppettider</h2>
          </div>

          <div className="rounded-2xl border border-warm/12 bg-warm-dark/[0.08] overflow-hidden">
            {HOURS.map(({ day, hours, closed }, i) => (
              <div
                key={day}
                className={`flex items-center justify-between px-6 py-4 ${
                  i < HOURS.length - 1 ? "border-b border-white/[0.07]" : ""
                } ${i === todayIndex ? "bg-warm/12 border-l-2 border-l-warm" : ""}`}
              >
                <span className={`font-medium ${i === todayIndex ? "text-white" : "text-white/72"}`}>
                  {day}
                  {i === todayIndex && (
                    <span className="ml-2 text-xs text-warm-light font-normal bg-warm/15 px-2 py-0.5 rounded-full">
                      idag
                    </span>
                  )}
                </span>
                <span className={`text-sm font-medium ${
                  closed ? "text-white/28" : i === todayIndex ? "text-warm-light" : "text-white/65"
                }`}>
                  {hours}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
