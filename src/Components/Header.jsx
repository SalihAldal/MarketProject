const Header = () => {
  return (
    <header className="flex flex-col gap-6 text-left md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
          Alışveriş Asistanı
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
          Alışveriş Listesi
        </h1>
      </div>
    </header>
  )
}

export default Header
