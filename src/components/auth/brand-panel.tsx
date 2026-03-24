export function BrandPanel() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-2xl shadow-emerald-950/20 backdrop-blur-xl sm:p-8 lg:min-h-[42rem] lg:p-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(138,213,183,0.18),_transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_28%)]" />
      <div className="relative flex h-full flex-col justify-between gap-10">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400/10 text-lg font-black tracking-[0.2em] text-emerald-200">
            VTD
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/70">
              Visión TD
            </p>
            <p className="text-sm text-slate-300">
              Portafolio de Proyectos TI
            </p>
          </div>
        </div>

        <div className="max-w-xl space-y-5">
          <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Acceso limpio, sólido y listo para escalar.
          </h1>
          <p className="max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
            Una base de Next.js pensada para crecer: componentes reutilizables,
            rutas claras y una pantalla de inicio totalmente responsiva.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["App Router", "Estructura moderna"],
            ["TypeScript", "Tipado consistente"],
            ["Tailwind", "UI rápida y flexible"],
          ].map(([title, description]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-slate-950/30 p-4"
            >
              <p className="text-sm font-semibold text-white">{title}</p>
              <p className="mt-1 text-xs leading-6 text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
