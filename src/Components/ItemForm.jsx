const ItemForm = ({
  formData,
  categories,
  onChange,
  onSubmit,
  onCancel,
  isEditing,
}) => {
  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <label className="text-xs font-semibold text-slate-500">
            Ürün Adı
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={onChange}
            placeholder="Örn: Süt, Ekmek, Kahve"
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500">Adet</label>
          <input
            type="number"
            name="qty"
            min="1"
            value={formData.qty}
            onChange={onChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500">
            Kategori
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={onChange}
            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-500">Not</label>
        <textarea
          name="note"
          rows="2"
          value={formData.note}
          onChange={onChange}
          placeholder="Market, marka veya hatırlatıcı not"
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-orange-600"
        >
          {isEditing ? 'Güncellemeyi Kaydet' : 'Listeye Ekle'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-300"
          >
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}

export default ItemForm
