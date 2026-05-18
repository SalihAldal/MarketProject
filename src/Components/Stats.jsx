const Stats = ({ total, done, remaining }) => {
  const progress = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: 'Toplam Ürün', value: total },
        { label: 'Tamamlanan', value: done },
        { label: 'Bekleyen', value: remaining },
      ].map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
        >
          <p className="text-sm text-slate-500">{stat.label}</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {stat.value}
          </p>
        </div>
      ))}
      <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-900 to-slate-700 p-4 text-white shadow-sm sm:col-span-3">
        <div className="flex items-center justify-between text-sm">
          <span>Tamamlanma</span>
          <span className="font-semibold">%{progress}</span>
        </div>
        <div className="mt-3 h-2 w-full rounded-full bg-white/20">
          <div
            className="h-2 rounded-full bg-orange-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Stats
