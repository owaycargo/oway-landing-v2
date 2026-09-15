import Image from "next/image"
import { COMPANY } from "@/modules/home/constants"

const socials = [
  { label: "TikTok @owaycargo", href: "https://www.tiktok.com/@owaycargo" },
  { label: "Instagram @oway.cargo", href: "https://www.instagram.com/oway.cargo" },
  { label: "YouTube OWAY Cargo", href: "https://www.youtube.com/@owaycargo" },
  { label: "Telegram t.me/owaycargo", href: "https://t.me/owaycargo" },
]

export function AboutShortSection() {
  return (
    <section id="about" className="w-full py-14 md:py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[15px] grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900">Мы — своя компания</h2>
          <p className="mt-5 text-slate-700 leading-relaxed md:text-lg">
            OWAY Cargo основан в {COMPANY.foundedYear} году в Стамбуле — для жителей СНГ, которые хотели отправлять и получать товары из Америки.
            В 2023 году открылись в Чикаго и запустили онлайн-заказы через склад в Делавэре. С 2025 года активно расширяемся по городам США —
            на сегодня у нас {COMPANY.citiesNow} точек приёма в крупных городах от Бруклина до Сан-Диего. До конца 2026 года будет {COMPANY.citiesPlanned} точек — в каждом городе, где живёт наша диаспора.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Мы регулярно спонсируем мероприятия кыргызской, казахской, узбекской, русской, белорусской и дагестанской диаспоры по всей Америке.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 rounded-full bg-slate-100 hover:bg-blue-600 hover:text-white transition-colors text-sm font-medium text-slate-800">{s.label}</a></li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-orange-100 aspect-[4/3] flex items-end justify-center">
          <Image src="/mascots/mascot-love.webp" alt="" width={1717} height={2516} sizes="320px" className="w-[55%] h-auto drop-shadow-xl" />
          <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-white/80 text-slate-700">Здесь будет фото команды / пункта приёма</span>
        </div>
      </div>
    </section>
  )
}
