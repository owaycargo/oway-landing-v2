"use client"

import { useEffect, useRef, useState } from "react"
import { COMPANY } from "@/modules/home/constants"

const counters = [
  { value: 1000, suffix: "+", label: "Довольных клиентов" },
  { value: COMPANY.citiesNow, suffix: ` → ${COMPANY.citiesPlanned}`, label: "Городов США (до конца 2026)" },
  { value: 100000, suffix: "+", label: "Доставленных посылок" },
  { value: COMPANY.foundedYear, suffix: "", label: "Год основания", plain: true },
]

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration)
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, target, duration])
  return n
}

function Counter({ value, suffix, label, plain, active }: (typeof counters)[number] & { active: boolean }) {
  const n = useCountUp(value, active)
  const text = plain ? String(n) : n.toLocaleString("ru-RU").replace(/ /g, " ")
  return (
    <div className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tabular-nums leading-none whitespace-nowrap">
        {text}
        <span className="text-orange-400">{suffix}</span>
      </div>
      <div className="mt-3 text-sm md:text-base text-slate-300">{label}</div>
    </div>
  )
}

export function CountersSection() {
  const ref = useRef<HTMLElement>(null)
  const [active, setActive] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={ref} className="w-full bg-slate-900 py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px] grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
        {counters.map((c) => (
          <Counter key={c.label} {...c} active={active} />
        ))}
      </div>
    </section>
  )
}
