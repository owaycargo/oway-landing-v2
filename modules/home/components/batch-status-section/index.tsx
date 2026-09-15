import { ArrowRight } from "lucide-react"
import { COMPANY } from "@/modules/home/constants"
import { BATCHES, BATCH_STATUS_UPDATED } from "./data"

const STATUS: Record<string, { label: string; cls: string }> = {
  collecting: { label: "📦 Собирается — принимаем посылки", cls: "bg-orange-50 text-orange-700 border-orange-200" },
  flying: { label: "🚀 В пути — в воздухе", cls: "bg-blue-50 text-blue-700 border-blue-200" },
  hub: { label: "🏭 На складе — прошли таможню", cls: "bg-violet-50 text-violet-700 border-violet-200" },
  courier: { label: "🚚 Курьерская доставка", cls: "bg-sky-50 text-sky-700 border-sky-200" },
  delivered: { label: "✅ Доставлено", cls: "bg-green-50 text-green-700 border-green-200" },
}

export function BatchStatusSection() {
  return (
    <section id="batches" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Статус текущих партий</h2>
        <p className="mt-3 text-center text-slate-600 md:text-lg">Проверь, где сейчас находится твоя партия</p>

        <div className="mt-10 grid gap-3 md:hidden">
          {BATCHES.map((b, i) => {
            const s = STATUS[b.status]
            return (
              <div key={i} className="rounded-2xl border border-slate-200 p-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="font-bold text-slate-900"><span className="mr-2">{b.flag}</span>{b.name}</div>
                  <div className="text-sm text-slate-500">от {b.shipped}</div>
                </div>
                <div className={`mt-3 inline-block text-sm font-semibold px-3 py-1 rounded-full border ${s.cls}`}>{s.label}{"hub" in b ? ` (${b.hub})` : ""}</div>
                <div className="mt-2 text-sm text-slate-600">Прибытие: {b.eta}</div>
              </div>
            )
          })}
        </div>

        <div className="hidden md:block mt-10 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>{["Направление", "Дата отправки", "Текущий статус", "Ожидаемое прибытие"].map((h) => <th key={h} className="px-6 py-4 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {BATCHES.map((b, i) => {
                const s = STATUS[b.status]
                return (
                  <tr key={i}>
                    <td className="px-6 py-4 font-bold text-slate-900"><span className="mr-2">{b.flag}</span>США → {b.name}</td>
                    <td className="px-6 py-4 text-slate-700">{b.shipped}</td>
                    <td className="px-6 py-4"><span className={`inline-block text-sm font-semibold px-3 py-1 rounded-full border ${s.cls}`}>{s.label}{"hub" in b ? ` (${b.hub})` : ""}</span></td>
                    <td className="px-6 py-4 text-slate-700">{b.eta}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
          <span className="text-slate-500">Последнее обновление: {BATCH_STATUS_UPDATED}</span>
          <a href={COMPANY.cabinetUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-blue-600 hover:underline">
            Детальный трекинг вашей посылки — в личном кабинете <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
