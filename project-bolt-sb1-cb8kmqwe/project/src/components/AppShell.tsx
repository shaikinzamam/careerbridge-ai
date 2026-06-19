import { ReactNode, useState } from 'react';
import { Menu, Search, Bell, Sparkles } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { useRouter } from '../router';
import { cn } from './ui/cn';

interface ShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function AppShell({ title, subtitle, children }: ShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { navigate } = useRouter();

  return (
    <div className="min-h-screen bg-ink-950">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-600/15 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-violet2-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-cyan2-600/10 blur-[120px]" />
      </div>

      <div className="flex">
        {/* desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/[0.06] bg-ink-900/60 backdrop-blur-xl lg:block">
          <Sidebar />
        </aside>

        {/* mobile drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <div className="absolute left-0 top-0 h-full w-72 border-r border-white/[0.06] bg-ink-900 shadow-glass">
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          {/* top bar */}
          <header className="sticky top-0 z-40 flex items-center gap-4 border-b border-white/[0.06] bg-ink-950/60 px-5 py-3.5 backdrop-blur-xl lg:px-8">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-300 hover:bg-white/[0.06] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold text-white">{title}</h1>
              {subtitle && <p className="truncate text-xs text-slate-500">{subtitle}</p>}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-slate-500" />
                <input
                  placeholder="Search…"
                  className="w-40 bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none"
                />
              </div>
              <button className="relative rounded-xl border border-white/[0.06] bg-white/[0.03] p-2.5 text-slate-300 transition-colors hover:bg-white/[0.06]">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan2-400" />
              </button>
              <button
                onClick={() => navigate('/app')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-600 to-violet2-600 px-3 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:scale-[1.02]"
              >
                <Sparkles className="h-4 w-4" /> Upgrade
              </button>
            </div>
          </header>

          <main className={cn('px-5 py-6 lg:px-8 lg:py-8')}>{children}</main>
        </div>
      </div>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
