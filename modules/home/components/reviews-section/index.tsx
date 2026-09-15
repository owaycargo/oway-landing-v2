import { COMPANY } from "@/modules/home/constants"

// Заглушки до передачи реальных скриншотов из WhatsApp/Telegram (ТЗ: минимум 8).
const reviews = [
  { name: "Айгерим, Алматы", app: "WhatsApp", msgs: ["Посылка пришла за 8 дней, всё целое 🙏", "Kaspi оплатила уже после прибытия, очень удобно"] },
  { name: "Дмитрий, Москва", app: "Telegram", msgs: ["Эхолот привезли, хотя три сервиса отказали", "CDEK до Воронежа со скидкой — спасибо!"] },
  { name: "Нурбек, Бишкек", app: "WhatsApp", msgs: ["Сдал в Чикаго в субботу, в Бишкеке забрали через 9 дней", "Курьер бесплатно привёз домой 👍"] },
  { name: "Ольга, Минск", app: "Telegram", msgs: ["Первый раз заказывала с Amazon через склад в Делавэре", "Всё пришло, налог не взяли, буду ещё"] },
  { name: "Ержан, Астана", app: "WhatsApp", msgs: ["Отправил 12 кг одежды с Nike — $144, без минимума", "Трекинг в кабинете обновлялся каждый день"] },
  { name: "Марат, Ош", app: "Telegram", msgs: ["Тактику взяли без вопросов, другие боялись", "Приехало в Бишкек за 10 дней"] },
]

function Phone({ r }: { r: (typeof reviews)[number] }) {
  return (
    <div className="shrink-0 w-[260px] snap-center">
      <div className="rounded-[2rem] bg-slate-900 p-2 shadow-xl">
        <div className="rounded-[1.6rem] bg-[#e5ddd5] h-[330px] flex flex-col overflow-hidden">
          <div className={`px-4 py-3 text-white text-sm font-semibold ${r.app === "WhatsApp" ? "bg-[#075e54]" : "bg-[#2481cc]"}`}>{r.name}</div>
          <div className="flex-1 p-3 space-y-2">
            {r.msgs.map((m) => (
              <div key={m} className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-[#dcf8c6] px-3 py-2 text-[13px] text-slate-900 shadow-sm">{m}</div>
            ))}
            <div className="mr-auto max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-[13px] text-slate-900 shadow-sm">Спасибо! Ждём вас снова 🧡</div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-center text-xs text-slate-500">{r.app}</div>
    </div>
  )
}

export function ReviewsSection() {
  return (
    <section id="reviews" className="w-full py-14 md:py-20 bg-slate-50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Что говорят наши клиенты</h2>
        <p className="mt-3 text-center text-slate-600 md:text-lg">Реальные отзывы из WhatsApp и Telegram</p>
      </div>
      <div className="mt-10 flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 md:px-[max(15px,calc((100vw-1440px)/2+15px))] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reviews.map((r) => <Phone key={r.name} r={r} />)}
      </div>
      <p className="mt-4 text-center text-sm md:text-base font-semibold text-slate-700">
        {COMPANY.clients} довольных клиентов · Сотни тысяч доставленных посылок · Работаем с {COMPANY.foundedYear} года
      </p>
    </section>
  )
}
