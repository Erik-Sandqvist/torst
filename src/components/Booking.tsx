"use client"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import AnimatedSection from "./AnimatedSection"

const schema = z.object({
  name: z.string().min(2, "Ange ditt namn"),
  email: z.string().email("Ange en giltig e-postadress"),
  phone: z.string().min(7, "Ange ett telefonnummer"),
  date: z.string().min(1, "Välj ett datum"),
  time: z.string().min(1, "Välj en tid"),
  guests: z.number().min(1, "Minst 1 gäst").max(20, "Max 20 gäster"),
  message: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const TIME_SLOTS = [
  "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00",
]

const inputClass =
  "w-full px-4 py-2.5 rounded-lg bg-white/[0.05] border border-white/10 text-white placeholder:text-white/25 focus:outline-none focus:border-warm/50 focus:ring-1 focus:ring-warm/30 transition-colors duration-200"

export default function Booking() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { guests: 2 },
  })

  const onSubmit = async (data: FormData) => {
    setStatus("loading")
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? "success" : "error")
      if (res.ok) reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="boka" className="py-24 px-6 bg-warm-dark/[0.04]">
      <div className="max-w-2xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <p className="text-warm-light text-sm font-medium tracking-widest uppercase mb-4">
            Reservera din plats
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-white">
            Boka bord
          </h2>
          <p className="text-white/45 mt-4 leading-relaxed">
            Fyll i formuläret så bekräftar vi din bokning inom kort.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          {status === "success" ? (
            <div className="rounded-2xl border border-warm/25 bg-warm/[0.08] p-10 text-center">
              <div className="w-14 h-14 rounded-full bg-warm/20 border border-warm/35 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-warm-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-white mb-2">Tack för din bokning!</h3>
              <p className="text-white/55">Vi återkommer med bekräftelse så snart som möjligt.</p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 text-warm-light text-sm hover:underline cursor-pointer"
              >
                Gör en ny bokning
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white/65 mb-1.5">
                    Namn <span className="text-warm-light">*</span>
                  </label>
                  <input id="name" {...register("name")} placeholder="Anna Andersson" className={inputClass} />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-white/65 mb-1.5">
                    Telefon <span className="text-warm-light">*</span>
                  </label>
                  <input id="phone" type="tel" {...register("phone")} placeholder="070 123 45 67" className={inputClass} />
                  {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white/65 mb-1.5">
                  E-post <span className="text-warm-light">*</span>
                </label>
                <input id="email" type="email" {...register("email")} placeholder="anna@exempel.se" className={inputClass} />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-white/65 mb-1.5">
                    Datum <span className="text-warm-light">*</span>
                  </label>
                  <input
                    id="date"
                    type="date"
                    {...register("date")}
                    min={new Date().toISOString().split("T")[0]}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                  {errors.date && <p className="mt-1 text-xs text-red-400">{errors.date.message}</p>}
                </div>
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-white/65 mb-1.5">
                    Tid <span className="text-warm-light">*</span>
                  </label>
                  <select
                    id="time"
                    {...register("time")}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#111] border border-white/10 text-white focus:outline-none focus:border-warm/50 focus:ring-1 focus:ring-warm/30 transition-colors duration-200 cursor-pointer"
                  >
                    <option value="">Välj tid</option>
                    {TIME_SLOTS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.time && <p className="mt-1 text-xs text-red-400">{errors.time.message}</p>}
                </div>
                <div>
                  <label htmlFor="guests" className="block text-sm font-medium text-white/65 mb-1.5">
                    Gäster <span className="text-warm-light">*</span>
                  </label>
                  <input
                    id="guests"
                    type="number"
                    min={1}
                    max={20}
                    {...register("guests", { valueAsNumber: true })}
                    className={`${inputClass} [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none`}
                  />
                  {errors.guests && <p className="mt-1 text-xs text-red-400">{errors.guests.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white/65 mb-1.5">
                  Meddelande{" "}
                  <span className="text-white/30 font-normal">(valfritt)</span>
                </label>
                <textarea
                  id="message"
                  {...register("message")}
                  rows={3}
                  placeholder="Allergier, önskemål, födelsedag..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">
                  Något gick fel. Försök igen eller kontakta oss direkt.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-3.5 bg-warm hover:bg-warm-light disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors duration-200 cursor-pointer"
              >
                {status === "loading" ? "Skickar..." : "Skicka bokningsförfrågan"}
              </button>
            </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  )
}
