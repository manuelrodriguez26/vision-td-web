import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8 lg:p-10">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/70">
          Acceso seguro
        </p>
        <h2 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Iniciar sesión
        </h2>
        <p className="text-sm leading-6 text-slate-400">
          Entra con tu correo corporativo o usa Google para continuar.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <Button
          type="button"
          variant="secondary"
          className="w-full"
          startIcon={
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
            >
              <path
                d="M21.35 11.1H12v2.95h5.37c-.24 1.42-1.5 4.16-5.37 4.16-3.23 0-5.86-2.68-5.86-5.98s2.63-5.98 5.86-5.98c1.84 0 3.07.79 3.78 1.47l2.58-2.48C16.71 3.64 14.61 2.75 12 2.75 6.92 2.75 2.8 6.87 2.8 11.95S6.92 21.15 12 21.15c5.32 0 8.84-3.74 8.84-9.02 0-.61-.07-1.08-.15-1.53h.66v.5Z"
                fill="currentColor"
              />
            </svg>
          }
        >
          Continuar con Google
        </Button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs uppercase tracking-[0.22em] text-slate-500">
            o usa tu correo
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <form className="space-y-4">
          <Input
            id="email"
            label="Correo electrónico"
            type="email"
            placeholder="nombre@empresa.com"
            autoComplete="email"
          />

          <Input
            id="password"
            label="Contraseña"
            type="password"
            placeholder="Tu contraseña"
            autoComplete="current-password"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <label className="inline-flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-white/20 bg-white/5 text-emerald-400 focus:ring-emerald-300/40"
              />
              Recordarme
            </label>
            <a
              href="#"
              className="text-sm font-medium text-emerald-200 transition hover:text-emerald-100"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <Button type="submit" className="w-full">
            Entrar
          </Button>
        </form>
      </div>
    </section>
  );
}
