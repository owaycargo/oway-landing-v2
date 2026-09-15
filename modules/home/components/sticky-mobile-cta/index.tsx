"use client"

import { useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"

// Показывается только на мобиле; прячется, пока в кадре калькулятор или лид-форма.
export function StickyMobileCta() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const targets = ["calculator", "lead"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!targets.length) return
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
      setHidden(visible.size > 0)
    }, { threshold: 0.2 })
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <div className={`md:hidden fixed inset-x-0 bottom-0 z-40 p-3 bg-white/90 backdrop-blur border-t border-slate-200 transition-transform ${hidden ? "translate-y-full" : ""}`}>
      <a
        href={COMPANY.registerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 h-14 rounded-2xl bg-blue-600 text-white font-bold text-base shadow-lg"
      >
        Получить адрес в США <ArrowRight className="w-5 h-5" />
      </a>
    </div>
  )
}
