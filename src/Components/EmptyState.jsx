const EmptyState = () => {
  return (
    <div className="rounded-3xl border border-dashed border-slate-200 bg-white/70 px-6 py-10 text-center">
      <p className="text-sm font-semibold text-slate-600">
        Henüz ürün eklenmedi.
      </p>
      <p className="mt-2 text-xs text-slate-400">
        İlk ürününü ekleyip alışveriş listeni oluşturmaya başla.
      </p>
    </div>
  )
}

export default EmptyState
