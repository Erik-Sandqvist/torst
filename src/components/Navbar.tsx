"use client"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
  { href: "#om-oss", label: "Om oss" },
  { href: "#ol", label: "Öl" },
  { href: "#mat", label: "Mat" },
  { href: "#oppettider", label: "Öppettider" },
  { href: "#hitta-oss", label: "Hitta oss" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0e0c09]/92 backdrop-blur-md shadow-lg shadow-black/40 border-b border-warm/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-serif text-xl font-semibold tracking-wide text-warm-light hover:text-white transition-colors duration-200">
          Törst
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="text-sm font-medium text-white/75 hover:text-white transition-colors duration-200 cursor-pointer">
              {label}
            </a>
          ))}
          <a href="#boka" className="px-4 py-2 bg-warm hover:bg-warm-light text-white text-sm font-medium rounded-md transition-colors duration-200 cursor-pointer shadow-md shadow-warm/20">
            Boka bord
          </a>
        </nav>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-white cursor-pointer p-2"
          aria-label={menuOpen ? "Stäng meny" : "Öppna meny"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0e0c09]/96 backdrop-blur-md border-t border-warm/15">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map(({ href, label }) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-white/80 hover:text-white transition-colors duration-200 py-1 cursor-pointer">
                {label}
              </a>
            ))}
            <a href="#boka" onClick={() => setMenuOpen(false)} className="mt-2 px-4 py-2 bg-warm hover:bg-warm-light text-white text-sm font-medium rounded-md transition-colors duration-200 text-center cursor-pointer">
              Boka bord
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
