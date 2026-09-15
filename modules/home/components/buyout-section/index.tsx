import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY } from "@/modules/home/constants"

const steps = ["Войди в личный кабинет → раздел Магазины", "Укажи сайт, товар, цвет, размер, количество и комментарии", "Менеджер свяжется, подтвердит цену и оформит заказ"]

export function BuyoutSection() {
  return (
    <section id="buyout" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px] grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900">Нет американской карты? <span className="text-orange-600">Купим за вас.</span></h2>
          <p className="mt-4 text-slate-600 md:text-lg">Выбери любой товар из любого магазина США — мы оформим заказ и отправим.</p>
          <ol className="mt-6 space-y-3">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-3 items-start">
                <span className="w-8 h-8 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center shrink-0 text-sm">{i + 1}</span>
                <span className="text-slate-800 pt-1">{s}</span>
              </li>
            ))}
          </ol>
          <a href={COMPANY.cabinetUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-8">
            <Button className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl text-base md:text-lg font-bold shadow-lg gap-2">
              Заказать выкуп <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
        <div className="hidden md:flex justify-center">
          <Image src="/mascots/mascot-money.webp" alt="" width={1717} height={2516} sizes="360px" className="w-full max-w-[360px] h-auto drop-shadow-xl" />
        </div>
      </div>
    </section>
  )
}
