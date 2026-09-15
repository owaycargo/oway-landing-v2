import { ArrowRight, CalendarDays, Package, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY, DESTINATIONS } from "@/modules/home/constants"

export function TariffsSection() {
  return (
    <section id="tariffs" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Тарифы и сроки</h2>
        <p className="mt-3 text-center text-slate-600 md:text-lg">Цена за килограмм от склада или пункта приёма до хаб-города</p>

        {/* desktop */}
        <div className="hidden md:block mt-10 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                {["Страна", "Тариф", "Срок", "Хаб прибытия", "Последняя миля"].map((h) => (
                  <th key={h} className="px-6 py-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {DESTINATIONS.map((d) => (
                <tr key={d.code} className="hover:bg-blue-50/40 transition-colors">
                  <td className="px-6 py-5 font-bold text-slate-900 text-lg"><span className="mr-2">{d.flag}</span>{d.name}</td>
                  <td className="px-6 py-5"><span className="text-2xl font-black text-orange-600">${d.price}</span><span className="text-slate-500">/кг</span></td>
                  <td className="px-6 py-5 font-semibold text-slate-800">{d.days}</td>
                  <td className="px-6 py-5 text-slate-800">{d.hub}</td>
                  <td className="px-6 py-5 text-slate-600">{d.lastMile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* mobile cards */}
        <div className="md:hidden mt-8 grid gap-3">
          {DESTINATIONS.map((d) => (
            <div key={d.code} className="rounded-2xl border border-slate-200 p-4 bg-white shadow-sm">
              <div className="flex items-center justify-between">
                <div className="font-bold text-lg text-slate-900"><span className="mr-2">{d.flag}</span>{d.name}</div>
                <div><span className="text-2xl font-black text-orange-600">${d.price}</span><span className="text-slate-500">/кг</span></div>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-slate-500">Срок</dt><dd className="font-semibold text-slate-800">{d.days}</dd>
                <dt className="text-slate-500">Хаб</dt><dd className="text-slate-800">{d.hub}</dd>
                <dt className="text-slate-500">Далее</dt><dd className="text-slate-600">{d.lastMile}</dd>
              </dl>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-blue-50 border border-blue-100 p-5 md:p-6 grid md:grid-cols-3 gap-4 text-sm md:text-[15px] text-slate-800">
          <div className="flex gap-3"><CalendarDays className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /><span><b>Онлайн-заказы</b> (склад Делавэр): отправка каждый вторник и пятницу</span></div>
          <div className="flex gap-3"><Package className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /><span><b>Офлайн-точки</b> (пункты приёма): отправка каждое воскресенье</span></div>
          <div className="flex gap-3"><ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /><span><b>Страховка до ${COMPANY.insuranceFree}</b> — бесплатно, автоматически</span></div>
        </div>
        <p className="mt-3 text-xs md:text-sm text-slate-500 text-center">Цена указана от склада / пункта приёма до хаб-города. Доставка от хаба до получателя уточняется отдельно.</p>

        <div className="mt-8 text-center">
          <a href="#calculator">
            <Button className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-base md:text-lg font-bold shadow-lg gap-2">
              Рассчитать точную стоимость <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
