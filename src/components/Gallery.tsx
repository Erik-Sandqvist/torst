import Image from "next/image"
import AnimatedSection from "./AnimatedSection"

interface Props {
  images: string[]
}

export default function Gallery({ images }: Props) {
  if (images.length === 0) return null

  return (
    <section className="py-24 px-6 bg-warm-dark/[0.06]">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-14">
          <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">
            Atmosfär
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">
            Välkommen in
          </h2>
        </AnimatedSection>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
          {images.map((src, i) => (
            <AnimatedSection key={src} delay={i * 0.06}>
              <div className="relative overflow-hidden rounded-xl break-inside-avoid">
                <Image
                  src={src}
                  alt={`Törst – atmosfär ${i + 1}`}
                  width={600}
                  height={800}
                  className="w-full object-cover hover:scale-105 transition-transform duration-500 cursor-default"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
