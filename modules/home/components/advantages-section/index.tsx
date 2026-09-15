import { MapPin, Package, Warehouse, DollarSign, Truck, ShieldCheck } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"

const cards = [
  { icon: MapPin, title: `${COMPANY.citiesPlanned} городов США — мы рядом`, text: `Пункты приёма там, где живут наши люди: Бруклин, Чикаго, ЛА, Сиэтл, Вашингтон, Бостон и другие крупные города. Сейчас ${COMPANY.citiesNow} городов, до конца 2026 — ${COMPANY.citiesPlanned}. Ни у кого нет столько.` },
  { icon: Package, title: "Товары без ограничений", text: "Эхолоты, тактическое снаряжение, коммерческая электроника, диски, SD-карты — везём то, от чего другие отказываются. Нет списка санкций." },
  { icon: Warehouse, title: "Свой склад в Делавэре", text: "Не арендованный адрес — наш реальный склад с нашими людьми. 90% конкурентов используют чужие склады. Мы ни от кого не зависим." },
  { icon: DollarSign, title: "От $12/кг — без минимума", text: "Нет минимального веса. Нет скрытых платежей. Можно отправить хоть 200 граммов. Одна из лучших цен на рынке." },
  { icon: Truck, title: "CDEK со скидкой 30%", text: "Партнёрский договор с CDEK — доставка по России и Беларуси дешевле, чем напрямую. Только у нас." },
  { icon: ShieldCheck, title: `Страховка $${COMPANY.insuranceFree} бесплатно`, text: "Каждая посылка застрахована автоматически. Двойное фото при приёмке — у нас и у клиента. Выше $500 — 3% (обычные) / 5% (электроника)." },
]

export function AdvantagesSection() {
  return (
    <section id="advantages" className="w-full py-14 md:py-20 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Почему выбирают OWAY</h2>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center"><Icon className="w-6 h-6" /></div>
              <h3 className="mt-4 font-bold text-lg text-slate-900">{title}</h3>
              <p className="mt-2 text-slate-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
