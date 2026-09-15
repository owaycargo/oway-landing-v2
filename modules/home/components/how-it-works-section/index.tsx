"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY } from "@/modules/home/constants"

const tabs = [
  {
    id: "cis",
    label: "Заказываю из СНГ",
    steps: [
      { title: "Зарегистрируйся — это 2 минуты", text: "Заходи на client.owaycargo.com и создай аккаунт." },
      { title: "Получи адрес в США", text: "Личный адрес на нашем складе в безналоговом штате Делавэр. Экономишь до 9% на налоге с продаж." },
      { title: "Заказывай в любом магазине", text: "Amazon, Nike, eBay, Apple, Walmart. Указывай наш адрес как адрес доставки." },
      { title: "Мы отправляем", text: "Посылка приходит к нам на склад, мы отправляем 2 раза в неделю. Оплата после прибытия в твой город." },
    ],
  },
  {
    id: "usa",
    label: "Отправляю из США",
    steps: [
      { title: "Найди ближайший пункт приёма", text: `${COMPANY.citiesNow} городов по всей Америке — магазины, барбершопы, мастерские рядом с домом.` },
      { title: "Сдай посылку", text: "Взвесим, сфотографируем и наклеим штрих-код. Двойное фото — у тебя и у нас." },
      { title: "Оплати через Zelle", text: "Перевод на наш американский счёт. Или получатель оплатит при получении." },
      { title: "Трекинг в личном кабинете", text: "От пункта приёма до двери получателя. Уведомления на каждом этапе." },
    ],
  },
]

export function HowItWorksSection() {
  const [active, setActive] = useState("cis")
  const tab = tabs.find((t) => t.id === active)!

  return (
    <section id="how-it-works" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Как получить заказ из США</h2>

        <div className="mt-8 flex justify-center">
          <div className="inline-flex p-1 rounded-2xl bg-slate-100">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`px-5 md:px-7 h-12 rounded-xl text-sm md:text-base font-bold transition-all ${
                  active === t.id ? "bg-white text-blue-700 shadow" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <ol className="mt-10 grid md:grid-cols-4 gap-6 relative">
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />
          {tab.steps.map((s, i) => (
            <li key={s.title} className="relative flex md:flex-col gap-4 md:gap-5">
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/30">
                {i + 1}
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-slate-600 leading-relaxed">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a href={COMPANY.registerUrl} target="_blank" rel="noopener noreferrer">
            <Button className="h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-base md:text-lg font-bold shadow-lg gap-2">
              Начать <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
