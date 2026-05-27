import Image from "next/image"
import AnimatedSection from "./AnimatedSection"

interface Props {
  image: string | null
}

export default function About({ image }: Props) {
  return (
    <section id="om-oss" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">
              Om oss
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">
              En plats att <br />
              <em>längta tillbaka till</em>
            </h2>
            <div className="space-y-4 text-white/72 leading-relaxed">
              <p>
                Törst grundades med en enkel övertygelse: det ska finnas ett ställe i Jönköping
                där ölälskare kan mötas, utbyta erfarenheter och njuta av noggrant utvalda brygder
                i en avslappnad och välkomnande miljö.
              </p>
              <p>
                Vi håller alltid ett roterande sortiment av hantverksöl från lokala och
                skandinaviska bryggerier, bredvid klassiker som aldrig sviker. Vår köksmeny är
                skapad för att komplettera ölet – enkelt, gott och lagat med omsorg.
              </p>
              <p>
                Välkommen in – oavsett om du vill sluta dagen med ett kallt glas eller fira med
                vänner.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {image ? (
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                <Image
                  src={image}
                  alt="Interiör på Törst pub"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            ) : (
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-warm-dark/30 to-[#0e0c09] border border-warm/15 flex flex-col items-center justify-center">
                <div className="font-serif text-8xl text-warm/20 leading-none">"</div>
                <p className="font-serif text-xl italic text-white/55 text-center max-w-xs leading-relaxed px-8">
                  Livet är för kort för dåligt öl.
                </p>
              </div>
            )}
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
