import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY } from "@/modules/home/constants"

export function FinalCtaSection() {
  return (
    <section className="w-full py-16 md:py-24 bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-400/20 rounded-full blur-3xl" />
      <div className="relative max-w-[1440px] mx-auto px-4 md:px-[15px] text-center">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-balance">Закажи из США прямо сейчас</h2>
        <p className="mt-4 text-blue-100 md:text-xl">Получи бесплатный адрес в Делавэре за 2 минуты</p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3 md:gap-4">
          <a href={COMPANY.registerUrl} target="_blank" rel="noopener noreferrer">
            <Button className="w-full sm:w-auto h-14 px-8 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl text-base md:text-lg font-bold shadow-xl gap-2">
              Зарегистрироваться бесплатно <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
          <a href="#calculator">
            <Button variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-2xl text-base md:text-lg font-bold border-2 border-white/60 bg-transparent text-white hover:bg-white hover:text-blue-700">
              Рассчитать стоимость
            </Button>
          </a>
        </div>
        <p className="mt-8 text-sm text-blue-200">
          Живёшь в США? <a href="#pickup" className="underline font-semibold text-white">Найти ближайший пункт →</a>
        </p>
      </div>
    </section>
  )
}
