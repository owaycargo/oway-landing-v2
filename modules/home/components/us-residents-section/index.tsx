import Link from "next/link"
import { ArrowRight, MapPin, DollarSign, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY } from "@/modules/home/constants"

const facts = [
  { icon: MapPin, text: `Пункт приёма рядом с твоим домом — ${COMPANY.citiesNow} городов по всей Америке, до конца 2026 будет ${COMPANY.citiesPlanned}` },
  { icon: DollarSign, text: "$18/кг в Россию и Беларусь, $12/кг в Кыргызстан и Казахстан" },
  { icon: Package, text: "Везём всё — эхолоты, тактику, электронику. Нет санкционных ограничений." },
]

export function UsResidentsSection() {
  return (
    <section id="usa" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <div className="rounded-3xl border-2 border-dashed border-orange-300 bg-orange-50/60 p-6 md:p-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <div className="text-xs uppercase tracking-wide text-orange-700 font-bold">🇺🇸 Для жителей США</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-black text-slate-900">Живёшь в США? Отправь посылку домой</h2>
            <ul className="mt-6 grid md:grid-cols-3 gap-4">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 items-start"><Icon className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" /><span className="text-slate-800">{text}</span></li>
              ))}
            </ul>
          </div>
          <Link href="/otpraviteli-iz-usa">
            <Button className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl text-base font-bold shadow-lg gap-2 whitespace-nowrap">
              Подробнее для отправителей из США <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
