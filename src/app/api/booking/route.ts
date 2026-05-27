import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.number().min(1).max(20),
  message: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = bookingSchema.parse(body)

    const resendKey = process.env.RESEND_API_KEY
    const bookingEmail = process.env.BOOKING_EMAIL

    if (resendKey && bookingEmail) {
      const { Resend } = await import("resend")
      const resend = new Resend(resendKey)

      await resend.emails.send({
        from: "Törst Bokningar <no-reply@torst.se>",
        to: bookingEmail,
        subject: `Ny bokning – ${data.name} – ${data.date} kl ${data.time}`,
        html: `
          <h2>Ny bordsbokning</h2>
          <table cellpadding="6" style="border-collapse:collapse">
            <tr><td><strong>Namn:</strong></td><td>${data.name}</td></tr>
            <tr><td><strong>E-post:</strong></td><td>${data.email}</td></tr>
            <tr><td><strong>Telefon:</strong></td><td>${data.phone}</td></tr>
            <tr><td><strong>Datum:</strong></td><td>${data.date}</td></tr>
            <tr><td><strong>Tid:</strong></td><td>${data.time}</td></tr>
            <tr><td><strong>Antal gäster:</strong></td><td>${data.guests}</td></tr>
            ${data.message ? `<tr><td><strong>Meddelande:</strong></td><td>${data.message}</td></tr>` : ""}
          </table>
        `,
      })

      await resend.emails.send({
        from: "Törst <no-reply@torst.se>",
        to: data.email,
        subject: "Bokningsförfrågan mottagen – Törst",
        html: `
          <p>Hej ${data.name},</p>
          <p>Vi har tagit emot din bokningsförfrågan för <strong>${data.guests} person${data.guests > 1 ? "er" : ""}</strong> den <strong>${data.date}</strong> kl <strong>${data.time}</strong>.</p>
          <p>Vi återkommer med bekräftelse så snart som möjligt.</p>
          <br/>
          <p>Välkommen till Törst!<br/><strong>Borgmästargränd 5, Jönköping</strong></p>
        `,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Ogiltig data" }, { status: 400 })
    }
    console.error("Booking error:", error)
    return NextResponse.json({ error: "Serverfel" }, { status: 500 })
  }
}
