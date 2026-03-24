import { BrandPanel } from "@/components/auth/brand-panel";
import { LoginForm } from "@/components/auth/login-form";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07100c]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(138,213,183,0.16),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.05),_transparent_25%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid w-full gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          <BrandPanel />
          <div className="flex items-center">
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}
