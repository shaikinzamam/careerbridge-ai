import { Logo } from './Logo';
import { useRouter } from '../router';
import { Github, Twitter, Linkedin } from 'lucide-react';

const cols = [
  {
    title: 'Product',
    items: ['Features', 'Pricing', 'Roadmap', 'Changelog'],
  },
  {
    title: 'Company',
    items: ['About', 'Careers', 'Blog', 'Contact'],
  },
  {
    title: 'Resources',
    items: ['Docs', 'API', 'Community', 'Status'],
  },
  {
    title: 'Legal',
    items: ['Privacy', 'Terms', 'Security', 'Cookies'],
  },
];

export function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              Bridge the gap between learning and your dream job with AI-powered career
              coaching.
            </p>
            <div className="mt-5 flex gap-2">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2 text-slate-400 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-sm font-semibold text-white">{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.items.map((it) => (
                  <li key={it}>
                    <button
                      onClick={() => navigate('/')}
                      className="text-sm text-slate-400 transition-colors hover:text-white"
                    >
                      {it}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500">
          <span>© 2026 CareerBridge AI. All rights reserved.</span>
          <span>Crafted for tomorrow's engineers.</span>
        </div>
      </div>
    </footer>
  );
}
