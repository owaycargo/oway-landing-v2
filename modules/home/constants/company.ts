// Единый источник цифр компании для лендинга — менять здесь, а не по секциям.
export const COMPANY = {
  registerUrl: "https://client.owaycargo.com/register",
  cabinetUrl: "https://client.owaycargo.com",
  telegramManager: "https://t.me/owaymanagersng",
  citiesNow: 15,
  citiesPlanned: 37,
  clients: "1 000+",
  parcels: "100 000+",
  foundedYear: 2022,
  insuranceFree: 500,
} as const

// Узбекистан открываем позже (через 2–3 месяца) — до запуска направления не показываем.
export const DESTINATIONS = [
  { code: "RU", flag: "🇷🇺", name: "Россия", price: 18, days: "16–21 день", hub: "Москва", lastMile: "CDEK по всей РФ (скидка 30%) или ваш курьер", shipDay: 2, shipLabel: "вторник (Делавэр)", transit: [16, 21] },
  { code: "BY", flag: "🇧🇾", name: "Беларусь", price: 18, days: "16–21 день", hub: "Москва", lastMile: "Москва → CDEK по всей РБ", shipDay: 2, shipLabel: "вторник (Делавэр)", transit: [16, 21] },
  { code: "KG", flag: "🇰🇬", name: "Кыргызстан", price: 12, days: "7–10 дней", hub: "Бишкек", lastMile: "Бесплатно по городу / курьер по регионам", shipDay: 0, shipLabel: "воскресенье", transit: [7, 10] },
  { code: "KZ", flag: "🇰🇿", name: "Казахстан", price: 12, days: "7–10 дней", hub: "Алматы", lastMile: "Курьерская или самовывоз", shipDay: 5, shipLabel: "пятница (Делавэр)", transit: [7, 10] },
] as const
