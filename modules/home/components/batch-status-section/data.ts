// Обновляет менеджер 1–2 раза в неделю. Статусы: collecting | flying | hub | courier | delivered
export const BATCH_STATUS_UPDATED = "15 сентября, 10:30"
export const BATCHES = [
  { code: "KG", flag: "🇰🇬", name: "Кыргызстан", shipped: "14 сентября", status: "flying", eta: "21–24 сентября" },
  { code: "KZ", flag: "🇰🇿", name: "Казахстан", shipped: "12 сентября", status: "hub", hub: "Алматы", eta: "19–22 сентября" },
  { code: "RU", flag: "🇷🇺", name: "Россия", shipped: "9 сентября", status: "flying", eta: "25–30 сентября" },
  { code: "BY", flag: "🇧🇾", name: "Беларусь", shipped: "2 сентября", status: "courier", eta: "18–23 сентября" },
  { code: "KG", flag: "🇰🇬", name: "Кыргызстан", shipped: "7 сентября", status: "delivered", eta: "Доставлено 15 сентября" },
] as const
