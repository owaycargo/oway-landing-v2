const cis = [
  { flags: "🇷🇺 🇧🇾", name: "Россия и Беларусь", ways: "Криптовалюта (USDT) · Российский банковский счёт" },
  { flags: "🇰🇬", name: "Кыргызстан", ways: "Криптовалюта · Кыргызская карта (Mbank, Optima)" },
  { flags: "🇰🇿", name: "Казахстан", ways: "Криптовалюта · Казахская карта (Kaspi, Halyk)" },
]

export function PaymentSection() {
  return (
    <section id="payment" className="w-full py-14 md:py-20 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Оплата любым удобным способом</h2>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold">Для отправителей в США</div>
            <div className="mt-3 flex items-center gap-3">
              <span className="w-12 h-12 rounded-xl bg-purple-600 text-white font-black flex items-center justify-center">Z</span>
              <div><div className="font-bold text-slate-900">Zelle</div><div className="text-sm text-slate-600">Перевод на наш американский счёт. Мгновенно, без комиссий.</div></div>
            </div>
            <p className="mt-5 text-sm text-slate-600">Отправители из США платят при сдаче посылки.</p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="text-xs uppercase tracking-wide text-slate-500 font-semibold">Для получателей в СНГ</div>
            <ul className="mt-3 space-y-3">
              {cis.map((c) => (
                <li key={c.name} className="flex gap-3"><span className="text-xl shrink-0">{c.flags}</span><div><div className="font-bold text-slate-900">{c.name}</div><div className="text-sm text-slate-600">{c.ways}</div></div></li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-slate-600">Получатели из СНГ платят после прибытия посылки в хаб-город.</p>
          </div>
        </div>
        <p className="mt-5 text-center text-xs md:text-sm text-slate-500">Скоро: оплата картой через Stripe — автоматически, без скриншотов и ручной проверки.</p>
      </div>
    </section>
  )
}
