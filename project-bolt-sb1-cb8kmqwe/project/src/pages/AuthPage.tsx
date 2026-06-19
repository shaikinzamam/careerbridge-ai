import { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { Logo } from '../components/Logo';
import { Button } from '../components/ui/Button';
import { useRouter } from '../router';
import { cn } from '../components/ui/cn';

export function AuthPage() {
  const { navigate } = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPw, setShowPw] = useState(false);

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* LEFT — form */}
      <div className="relative flex flex-col bg-ink-950 px-6 py-8 sm:px-10 lg:px-16">
        <button onClick={() => navigate('/')} className="self-start">
          <Logo />
        </button>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            <button
              onClick={() => navigate('/')}
              className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to home
            </button>

            <h1 className="text-3xl font-bold tracking-tight text-white">
              {mode === 'login' ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              {mode === 'login'
                ? 'Sign in to continue your career journey.'
                : 'Start bridging the gap to your dream job today.'}
            </p>

            <div className="mt-6 flex rounded-xl border border-white/[0.06] bg-white/[0.03] p-1">
              {(['login', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={cn(
                    'flex-1 rounded-lg px-4 py-2 text-sm font-medium transition-all',
                    mode === m
                      ? 'bg-gradient-to-r from-brand-600 to-violet2-600 text-white shadow-glow'
                      : 'text-slate-400 hover:text-white',
                  )}
                >
                  {m === 'login' ? 'Sign in' : 'Create Account'}
                </button>
              ))}
            </div>

            <form
              className="mt-5 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                navigate('/app');
              }}
            >
              {mode === 'signup' && (
                <Field label="Full name" type="text" placeholder="Aarav Rao" icon={<Sparkles className="h-4 w-4" />} />
              )}
              <Field
                label="Email"
                type="email"
                placeholder="you@careerbridge.ai"
                icon={<Mail className="h-4 w-4" />}
              />
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-300">Password</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => setMode('signup')}
                      className="text-xs text-brand-300 hover:text-brand-200"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPw ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 pl-10 pr-10 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-brand-400/40 focus:bg-white/[0.05] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {mode === 'signup' && (
                <label className="flex items-start gap-2 text-xs text-slate-400">
                  <input type="checkbox" defaultChecked className="mt-0.5 accent-brand-500" />
                  <span>
                    I agree to the{' '}
                    <span className="text-brand-300">Terms of Service</span> and{' '}
                    <span className="text-brand-300">Privacy Policy</span>.
                  </span>
                </label>
              )}

              <Button type="submit" className="w-full" size="lg">
                {mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/[0.06]" />
              <span className="text-xs text-slate-500">or continue with</span>
              <div className="h-px flex-1 bg-white/[0.06]" />
            </div>

            <button
              onClick={() => navigate('/app')}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 text-sm font-medium text-white transition-all hover:bg-white/[0.06]"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <p className="mt-6 text-center text-sm text-slate-400">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="font-medium text-brand-300 hover:text-brand-200"
              >
                {mode === 'login' ? 'Create Account' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600">
          © 2026 CareerBridge AI · Secured by 256-bit encryption
        </p>
      </div>

      {/* RIGHT — illustration */}
      <div className="relative hidden overflow-hidden bg-ink-900 lg:block">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-40" />
          <div className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-brand-600/30 blur-[120px]" />
          <div className="absolute bottom-1/4 right-0 h-96 w-96 rounded-full bg-violet2-600/25 blur-[120px]" />
          <div className="absolute left-1/3 top-0 h-72 w-72 rounded-full bg-cyan2-600/20 blur-[100px]" />
        </div>

        <div className="relative flex h-full flex-col justify-center px-16">
          {/* AI orb */}
          <div className="relative mx-auto mb-10">
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-brand-400/30" />
            <div className="absolute inset-6 animate-spin-slow rounded-full border border-dashed border-cyan2-400/20" style={{ animationDirection: 'reverse' }} />
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 via-violet2-500 to-cyan2-500 shadow-glow">
              <div className="absolute inset-2 animate-pulse-glow rounded-full bg-ink-950/40 backdrop-blur-sm" />
              <Sparkles className="relative h-12 w-12 text-white" />
            </div>
            {/* floating dots */}
            {[
              { t: '0s', l: '-20px' },
              { t: '0.8s', l: '120%' },
              { t: '1.6s', l: '50%', top: '-24px' },
            ].map((d, i) => (
              <span
                key={i}
                className="absolute h-2 w-2 animate-float rounded-full bg-cyan2-400 shadow-glow-cyan"
                style={{ left: d.l, top: d.top ?? 'auto', bottom: d.top ? 'auto' : '20%', animationDelay: d.t }}
              />
            ))}
          </div>

          <h2 className="text-balance text-center text-3xl font-bold leading-tight text-white">
            Your AI co-pilot for the entire job hunt.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-center text-slate-400">
            Six specialized agents, infinite context. Career Bridge AI learns your goals and works
            alongside you — every single day.
          </p>

          <div className="mx-auto mt-10 grid max-w-md gap-3">
            {[
              { icon: TrendingUp, text: '94% average ATS score lift in one pass' },
              { icon: ShieldCheck, text: 'Bank-grade encryption. Your data stays yours.' },
              { icon: Sparkles, text: 'AI mock interviews indistinguishable from a real panel.' },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.text}
                  className="flex items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 backdrop-blur"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500/30 to-violet2-500/20">
                    <Icon className="h-4 w-4 text-brand-300" />
                  </div>
                  <span className="text-sm text-slate-300">{f.text}</span>
                </div>
              );
            })}
          </div>

          <div className="mx-auto mt-10 flex items-center gap-2 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {['from-brand-500 to-violet2-500', 'from-cyan-500 to-brand-500', 'from-violet2-500 to-cyan2-500'].map(
                (g, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink-900 bg-gradient-to-br text-[10px] font-semibold text-white',
                      g,
                    )}
                  >
                    {['AM', 'J', 'SR'][i]}
                  </div>
                ),
              )}
            </div>
            <span>
              <Check className="mr-1 inline h-3.5 w-3.5 text-emerald-400" />
              Joined by 50,000+ engineers
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  type,
  placeholder,
  icon,
}: {
  label: string;
  type: string;
  placeholder?: string;
  icon: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
          {icon}
        </span>
        <input
          type={type}
          placeholder={placeholder}
          className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-brand-400/40 focus:bg-white/[0.05] focus:outline-none"
        />
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}
