const ItemRow = ({ item, onToggle, onEdit, onDelete }) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => onToggle(item.id)}
          aria-label={`${item.title} tamamlandı mı`}
          className={`mt-1 flex h-5 w-5 items-center justify-center rounded-full border transition ${
            item.done
              ? 'border-emerald-500 bg-emerald-500 text-white'
              : 'border-slate-300 text-transparent hover:border-emerald-400'
          }`}
        >
          ✓
        </button>
        <div>
          <p
            className={`text-sm font-semibold ${
              item.done ? 'text-slate-400 line-through' : 'text-slate-900'
            }`}
          >
            {item.title}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {item.category} • {item.qty} adet
          </p>
          {item.note && (
            <p className="mt-2 text-xs text-slate-400">{item.note}</p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 text-xs font-semibold">
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="rounded-full border border-slate-200 px-4 py-2 text-slate-500 transition hover:border-slate-300"
        >
          Düzenle
        </button>
        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-red-500 transition hover:border-red-300"
        >
          Sil
        </button>
      </div>
    </div>
  )
}

export default ItemRow
