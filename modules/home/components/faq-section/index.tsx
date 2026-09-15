import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export const FAQ = [
  { q: "Как я получу адрес в США?", a: "После регистрации на client.owaycargo.com вам сразу выдаётся личный адрес на нашем складе в Делавэре. Адрес виден в личном кабинете. Используйте его при заказе в любом американском магазине." },
  { q: "Могу ли я заказать с Amazon, Nike, eBay?", a: "Да. Заказывайте в любом американском магазине или маркетплейсе. Указывайте наш адрес в Делавэре как адрес доставки. Если магазин не принимает международные карты — воспользуйтесь услугой выкупа." },
  { q: "Как работает оплата, если у меня нет долларов?", a: "Оплата происходит после прибытия посылки в ваш город. Принимаем криптовалюту (USDT), местные карты (Kaspi, Mbank, Optima, Halyk) и российский банковский перевод." },
  { q: "Берёте ли вы электронику и санкционные товары?", a: "Да. Мы везём эхолоты, тактическое снаряжение, коммерческую электронику, SD-карты, диски и другие товары, от которых отказываются другие. Нет списка санкций. Нельзя только оружие, наркотики и взрывчатые вещества." },
  { q: "Что если посылка потеряется или придёт повреждённой?", a: "Каждая посылка автоматически застрахована до $500 бесплатно. При отправке из офлайн-пункта делается двойное фото — у вас и у нас. Выше $500 — страховка 3% (обычные товары) или 5% (электроника)." },
  { q: "Сколько времени хранится посылка на складе в Делавэре?", a: "До 30 дней бесплатно. Можно накапливать несколько заказов из разных магазинов и отправить одной партией — это экономит на доставке." },
  { q: "Как отследить доставку из США в Кыргызстан или Россию?", a: "Трекинг доступен в личном кабинете (client.owaycargo.com) от момента отправки до доставки получателю. Если посылка передаётся курьерской службе — добавляется трек курьера." },
  { q: "Можно ли отправить большую коммерческую партию?", a: "Да. Для оптовых клиентов и бизнеса — индивидуальные условия и скидки при объёме. Свяжитесь с менеджером для обсуждения." },
]

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  return (
    <section id="faq" className="w-full py-14 md:py-20 bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-3xl mx-auto px-4 md:px-[15px]">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 text-center">Частые вопросы</h2>
        <Accordion type="single" collapsible className="mt-10 rounded-2xl bg-white border border-slate-200 px-5 shadow-sm">
          {FAQ.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base md:text-lg font-bold text-slate-900 hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed md:text-base">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
