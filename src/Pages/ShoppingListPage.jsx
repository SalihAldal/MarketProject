import { useEffect, useMemo, useState } from 'react'
import EmptyState from '../Components/EmptyState'
import FilterBar from '../Components/FilterBar'
import Header from '../Components/Header'
import ItemForm from '../Components/ItemForm'
import ItemRow from '../Components/ItemRow'
import SectionCard from '../Components/SectionCard'
import Stats from '../Components/Stats'
import {
  createShoppingItem,
  defaultCategories,
} from '../Interfaces/shoppingItem'

const STORAGE_KEY = 'shopping-list-items'

const seedItems = [
  {
    id: 'demo-1',
    title: 'Süt',
    qty: 2,
    category: 'Market',
    note: 'Yağsız tercih',
    done: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    title: 'Muz',
    qty: 6,
    category: 'Manav',
    note: '',
    done: true,
    createdAt: new Date().toISOString(),
  },
]

const defaultForm = {
  title: '',
  qty: 1,
  category: defaultCategories[0],
  note: '',
}

const ShoppingListPage = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : seedItems
  })
  const [formData, setFormData] = useState(defaultForm)
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const totals = useMemo(() => {
    const done = items.filter((item) => item.done).length
    return { total: items.length, done, remaining: items.length - done }
  }, [items])

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesFilter =
        filter === 'all' ||
        (filter === 'done' && item.done) ||
        (filter === 'active' && !item.done)
      const matchesQuery = item.title
        .toLowerCase()
        .includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [items, filter, query])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'qty' ? Number(value) : value,
    }))
  }

  const resetForm = () => {
    setFormData(defaultForm)
    setEditingId(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.title.trim()) {
      return
    }

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: formData.title.trim(),
                qty: formData.qty,
                category: formData.category,
                note: formData.note.trim(),
              }
            : item,
        ),
      )
      resetForm()
      return
    }

    setItems((prev) => [createShoppingItem(formData), ...prev])
    setFormData(defaultForm)
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setFormData({
      title: item.title,
      qty: item.qty,
      category: item.category,
      note: item.note,
    })
  }

  const handleToggle = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    )
  }

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handleClearDone = () => {
    setItems((prev) => prev.filter((item) => !item.done))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50 px-4 pb-16 pt-12 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
        <Header />
        <Stats total={totals.total} done={totals.done} remaining={totals.remaining} />
        <SectionCard title={editingId ? 'Ürünü Güncelle' : 'Yeni Ürün Ekle'}>
          <ItemForm
            formData={formData}
            categories={defaultCategories}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            isEditing={Boolean(editingId)}
          />
        </SectionCard>
        <SectionCard
          title="Alışveriş Listesi"
          action={
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
              {filteredItems.length} öğe
            </span>
          }
        >
          <div className="flex flex-col gap-6">
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              query={query}
              setQuery={setQuery}
              onClearDone={handleClearDone}
            />
            {filteredItems.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="grid gap-4">
                {filteredItems.map((item) => (
                  <ItemRow
                    key={item.id}
                    item={item}
                    onToggle={handleToggle}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}

export default ShoppingListPage
