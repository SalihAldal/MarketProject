const SectionCard = ({ title, subtitle, action, children }) => {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur sm:p-8">
      {(title || subtitle || action) && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default SectionCard
