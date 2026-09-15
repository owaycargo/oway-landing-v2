import { Plane, Users, ShieldCheck, MapPin, BadgeCheck } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"

const items = [
  { icon: Plane, text: "Авиадоставка — 7–21 день" },
  { icon: Users, text: `Более ${COMPANY.clients.replace("+", "")} клиентов` },
  { icon: ShieldCheck, text: `Страховка $${COMPANY.insuranceFree} — бесплатно` },
  { icon: MapPin, text: `${COMPANY.citiesNow} городов США` },
  { icon: BadgeCheck, text: `Работаем с ${COMPANY.foundedYear} года` },
]

export function TrustBarSection() {
  return (
    <section className="w-full bg-white border-y border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <ul className="flex md:justify-between gap-6 md:gap-4 overflow-x-auto py-4 md:py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2.5 shrink-0 text-sm md:text-base font-semibold text-slate-800">
              <span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
