import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { COMPANY, DESTINATIONS } from "@/modules/home/constants"

export function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-br from-white via-blue-50/30 to-blue-100/40 overflow-hidden">
      <div className="absolute top-10 md:top-20 right-5 md:right-10 w-48 h-48 md:w-96 md:h-96 bg-blue-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 md:bottom-20 left-5 md:left-10 w-40 h-40 md:w-80 md:h-80 bg-orange-200/20 rounded-full blur-3xl" />

      <div className="relative w-full max-w-[1440px] mx-auto px-4 md:px-[15px] py-10 md:py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 md:space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.05] text-balance">
              Заказывай из США — <span className="text-orange-600">получай дома</span>
            </h1>

            <p className="text-base md:text-xl text-slate-700 leading-relaxed max-w-xl">
              Доставка из США в Россию, Беларусь, Кыргызстан и Казахстан.
              <br className="hidden sm:block" /> От <b className="text-slate-900">$12/кг</b>. Без минимального веса. Без ограничений по товарам.
            </p>

            <ul className="flex flex-wrap gap-2">
              {DESTINATIONS.map((d) => (
                <li key={d.code} className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-full px-3 py-1.5 text-sm font-medium text-slate-800 shadow-sm">
                  <span aria-hidden>{d.flag}</span> {d.name}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-1">
              <a href={COMPANY.registerUrl} target="_blank" rel="noopener noreferrer">
                <Button className="w-full sm:w-auto h-14 px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-base md:text-lg font-bold shadow-lg hover:shadow-xl transition-all gap-2">
                  Получить адрес в США <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="#calculator">
                <Button variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-2xl text-base md:text-lg font-bold border-2 border-slate-300 bg-white/70 hover:bg-white text-slate-900">
                  Рассчитать стоимость
                </Button>
              </a>
            </div>

            <p className="text-sm text-slate-500">
              Живёшь в США и хочешь отправить посылку домой?{" "}
              <Link href="/otpraviteli-iz-usa" className="text-blue-600 font-medium hover:underline">
                Смотри условия для отправителей →
              </Link>
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18),transparent_60%)] blur-2xl" />
              <Image
                src="/mascots/mascot-wink.webp"
                alt="OWAY — маскот"
                width={1717}
                height={2516}
                priority
                sizes="(max-width: 768px) 0px, 460px"
                className="relative w-full max-w-[460px] h-auto mx-auto drop-shadow-[0_25px_40px_rgba(15,23,42,0.25)] animate-[float_6s_ease-in-out_infinite]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
