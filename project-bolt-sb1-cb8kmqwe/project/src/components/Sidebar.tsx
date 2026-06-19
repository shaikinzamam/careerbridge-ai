import { LogOut, X } from 'lucide-react';
import { Logo } from './Logo';
import { useRouter } from '../router';
import { cn } from './ui/cn';
import { dashboardNav } from './nav';

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { path, navigate } = useRouter();

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 py-5">
        <button
          onClick={() => navigate('/')}
          className="focus:outline-none"
        >
          <Logo />
        </button>
        {onNavigate && (
          <button
            onClick={onNavigate}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.06] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>
        {dashboardNav.map((item) => {
          const active = path === item.path;
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path);
                onNavigate?.();
              }}
              className={cn(
                'group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                active
                  ? 'bg-gradient-to-r from-brand-500/20 to-violet2-500/10 text-white shadow-glow'
                  : 'text-slate-400 hover:bg-white/[0.05] hover:text-white',
              )}
            >
              <Icon
                className={cn(
                  'h-[18px] w-[18px] transition-colors',
                  active ? 'text-brand-300' : 'text-slate-500 group-hover:text-slate-300',
                )}
              />
              {item.label}
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan2-400 shadow-glow-cyan" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3 px-3 pb-5">
        <div className="glass rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet2-500 text-sm font-semibold text-white">
              AR
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">Aarav Rao</p>
              <p className="truncate text-xs text-slate-500">Pro · Tier 2</p>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-white"
        >
          <LogOut className="h-[18px] w-[18px]" />
          Exit to home
        </button>
      </div>
    </div>
  );
}
