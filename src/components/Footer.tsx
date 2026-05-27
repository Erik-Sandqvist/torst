const HOURS = [
  { days: "Tis–Tors", hours: "16:00 – 23:00" },
  { days: "Fredag", hours: "15:00 – 00:00" },
  { days: "Lördag", hours: "13:00 – 00:00" },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-forest-light/30 bg-forest/70">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <span className="font-serif text-2xl font-semibold text-warm-light">Törst</span>
            <p className="mt-3 text-white/60 text-sm leading-relaxed max-w-xs">
              Din lokala ölpub i hjärtat av Jönköping. Välkommen in.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/50 uppercase tracking-widest mb-4">
              Öppettider
            </h3>
            <div className="space-y-2">
              {HOURS.map(({ days, hours }) => (
                <div key={days} className="flex justify-between text-sm">
                  <span className="text-white/65">{days}</span>
                  <span className="text-white/85">{hours}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm">
                <span className="text-white/30">Mån &amp; Sön</span>
                <span className="text-white/30">Stängt</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium text-white/50 uppercase tracking-widest mb-4">
              Hitta oss
            </h3>
            <div className="space-y-1.5 text-sm text-white/55">
              <p>Borgmästargränd 5</p>
              <p>553 20 Jönköping</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/25">
          <p>© {year} Törst. Alla rättigheter förbehållna.</p>
          <p>Serverar alkohol – Du måste vara 18 år för att besöka oss.</p>
        </div>
      </div>
    </footer>
  )
}
