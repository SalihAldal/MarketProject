export const createShoppingItem = ({ title, qty, category, note }) => ({
  id: crypto.randomUUID(),
  title: title.trim(),
  qty: Number.isNaN(Number(qty)) ? 1 : Number(qty),
  category,
  note: note.trim(),
  done: false,
  createdAt: new Date().toISOString(),
})

export const defaultCategories = [
  'Genel',
  'Manav',
  'Market',
  'Şarküteri',
  'Temizlik',
  'Evcil',
]
