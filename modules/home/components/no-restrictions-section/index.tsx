import { ArrowRight } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"

const tags = [
  "Вся бытовая электроника", "Коммерческая техника", "Эхолоты и навигация", "Тактическое снаряжение",
  "Военная одежда и экипировка", "Профессиональные инструменты", "SD-карты, диски, накопители",
  "Оптовые партии товаров", "Личные вещи любого объёма",
]

export function NoRestrictionsSection() {
  return (
    <section className="w-full py-14 md:py-20 bg-blue-700 text-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px] text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black">Отправляем то, что другие не берут</h2>
        <p className="mt-3 text-blue-100 md:text-lg max-w-2xl mx-auto">У нас нет списка санкционных ограничений. Если это не оружие и не взрывчатка — доставим.</p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {tags.map((t) => (
            <li key={t} className="px-4 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm md:text-base font-medium">{t}</li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-blue-200">Нельзя: оружие, наркотики, взрывчатые вещества и другие законодательно запрещённые предметы.</p>
        <a href={COMPANY.telegramManager} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-bold text-white hover:underline">
          Не уверены — спросите менеджера. Разберём индивидуально <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
