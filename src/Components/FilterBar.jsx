const FilterBar = ({ filter, setFilter, query, setQuery, onClearDone }) => {
  const filters = [
    { id: 'all', label: 'Tümü' },
    { id: 'active', label: 'Bekleyen' },
    { id: 'done', label: 'Tamamlanan' },
  ]

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              filter === item.id
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 text-slate-500 hover:border-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Liste içinde ara..."
          className="w-full max-w-xs rounded-2xl border border-slate-200 px-4 py-2 text-xs text-slate-600 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
        />
        <button
          type="button"
          onClick={onClearDone}
          className="rounded-2xl border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-semibold text-orange-600 transition hover:border-orange-300"
        >
          Tamamlananları Temizle
        </button>
      </div>
    </div>
  )
}

export default FilterBar
