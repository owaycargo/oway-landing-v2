import { DESTINATIONS } from "@/modules/home/constants"

// Даты считаются автоматически от текущей даты: ближайший день отправки по направлению.
function nextWeekday(from: Date, weekday: number) {
  const d = new Date(from)
  const diff = (weekday - d.getDay() + 7) % 7 || 7
  d.setDate(d.getDate() + diff)
  return d
}
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000)
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const fmt = (d: Date) => cap(d.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" }))
const fmtShort = (d: Date) => d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })

export function ScheduleSection() {
  const now = new Date()
  const rows = DESTINATIONS.map((d) => {
    const ship = nextWeekday(now, d.shipDay)
    return { ...d, ship, deadline: addDays(ship, -1), eta: [addDays(ship, d.transit[0]), addDays(ship, d.transit[1])] }
  })

  return (
    <section id="schedule" className="w-full py-14 md:py-20 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Ближайшие отправки</h2>
        <p className="mt-3 text-center text-slate-600 md:text-lg">Успей сдать посылку до указанной даты — отправим ближайшей партией</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {rows.map((r) => (
            <div key={r.code} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col gap-4">
              <div className="flex items-center gap-2 font-bold text-lg text-slate-900"><span className="text-2xl">{r.flag}</span> США → {r.name}</div>
              <div className="rounded-xl bg-orange-50 border border-orange-100 px-4 py-3">
                <div className="text-xs uppercase tracking-wide text-orange-700 font-semibold">Сдай до</div>
                <div className="font-bold text-slate-900">{fmt(r.deadline)}</div>
              </div>
              <dl className="text-sm space-y-1.5">
                <div className="flex justify-between gap-3"><dt className="text-slate-500">Отправка</dt><dd className="font-semibold text-slate-800 text-right">{fmt(r.ship)}</dd></div>
                <div className="flex justify-between gap-3"><dt className="text-slate-500">Прибытие в {r.hub}</dt><dd className="font-semibold text-slate-800 text-right">~{fmtShort(r.eta[0])} – {fmtShort(r.eta[1])}</dd></div>
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Офлайн-точки: отправка каждое воскресенье · Онлайн (Делавэр): каждый вторник и пятницу · Обновлено: {fmtShort(now)}
        </p>
      </div>
    </section>
  )
}
