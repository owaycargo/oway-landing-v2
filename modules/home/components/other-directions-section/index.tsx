import { ArrowRight } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"

const countries = ["🇨🇳 Китай", "🇰🇷 Корея", "🇩🇪 Германия", "🇮🇹 Италия", "🇹🇷 Турция"]

export function OtherDirectionsSection() {
  return (
    <section className="w-full py-10 md:py-14 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px] flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">Доставляем не только из США</h2>
          <p className="mt-1 text-slate-600">OWAY Cargo также работает с другими странами отправки. Условия — у менеджера.</p>
        </div>
        <ul className="flex flex-wrap gap-2 justify-center">
          {countries.map((c) => <li key={c} className="px-4 py-2 rounded-full bg-white border border-slate-200 font-medium text-slate-800">{c}</li>)}
        </ul>
        <a href={COMPANY.telegramManager} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold text-blue-600 hover:underline whitespace-nowrap">
          Уточнить условия <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
