import {
  ArrowRight,
  Upload,
  FileText,
  Radar,
  Map,
  BookOpen,
  Mic,
  Activity,
  Sparkles,
  Check,
  Star,
  Zap,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Reveal } from '../components/ui/Reveal';
import { useReveal } from '../components/ui/useReveal';
import { ProgressRing } from '../components/charts/ProgressRing';
import { LineChart } from '../components/charts/LineChart';
import { useRouter } from '../router';

const features = [
  {
    icon: FileText,
    title: 'Resume Intelligence Agent',
    desc: 'Deep-parse your resume, surface ATS red flags, and get instantly actionable rewrites vetted against 12,000+ hiring rubrics.',
    color: 'from-brand-500 to-brand-400',
    tag: 'ATS-Optimized',
  },
  {
    icon: Radar,
    title: 'Skill Gap Radar',
    desc: 'Compare your current skill profile against target roles in real time and see exactly where the gaps are — quantified.',
    color: 'from-cyan-500 to-cyan2-400',
    tag: 'Live Analysis',
  },
  {
    icon: Map,
    title: 'Career Roadmap Builder',
    desc: 'Generate a personalized, week-by-week roadmap from where you are today to the offer letter — no guesswork.',
    color: 'from-violet2-500 to-violet2-400',
    tag: 'Personalized',
  },
  {
    icon: BookOpen,
    title: 'Smart Learning Navigator',
    desc: 'Curated free + premium resources filtered by your gaps. Stop wasting hours choosing what to learn next.',
    color: 'from-emerald-500 to-emerald-400',
    tag: 'Curated',
  },
  {
    icon: Mic,
    title: 'Interviewer Simulator AI',
    desc: 'Practice with an AI that talks back. Real-time feedback on answers, voice, and confidence, scored like a real panel.',
    color: 'from-amber-500 to-amber-400',
    tag: 'Voice + Text',
  },
  {
    icon: Activity,
    title: 'Readiness Tracker',
    desc: "One number that tells you when you're actually interview-ready. Track mastery, streaks, and milestones to the finish.",
    color: 'from-rose-500 to-rose-400',
    tag: 'Track Progress',
  },
];

const stats = [
  { value: '50K+', label: 'Resumes analyzed' },
  { value: '94%', label: 'ATS score lift' },
  { value: '3.2x', label: 'More interviews' },
  { value: '12K+', label: 'Hiring rubrics' },
];

const steps = [
  {
    n: '01',
    title: 'Upload your resume',
    desc: 'Drop a PDF and our AI parses every section, line, and keyword in seconds.',
  },
  {
    n: '02',
    title: 'Get your gap analysis',
    desc: 'We benchmark you against your target role and surface exactly what to learn.',
  },
  {
    n: '03',
    title: 'Follow your roadmap',
    desc: 'A clear, week-by-week plan with curated resources — free where possible.',
  },
  {
    n: '04',
    title: 'Crush the interview',
    desc: 'Mock interviews with live AI feedback until your readiness score hits green.',
  },
];

export function LandingPage() {
  const { navigate } = useRouter();
  const rootRef = useReveal<HTMLDivElement>();

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-hidden bg-ink-950">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute -left-40 top-[-10%] h-[480px] w-[480px] rounded-full bg-brand-600/20 blur-[140px]" />
        <div className="absolute right-[-10%] top-[20%] h-[420px] w-[420px] rounded-full bg-violet2-600/20 blur-[140px]" />
        <div className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-cyan2-600/15 blur-[140px]" />
      </div>

      <Navbar />

      {/* HERO */}
      <section className="relative mx-auto max-w-7xl px-5 pt-36 pb-20 lg:px-8 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan2-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan2-400" />
                </span>
                AI-native career coaching · Now in open beta
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Bridge the Gap Between Learning and Your{' '}
                <span className="gradient-text">Dream Job</span> with AI
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-slate-400 sm:text-lg">
                CareerBridge AI analyzes resumes, identifies skill gaps, builds personalized
                roadmaps, recommends learning resources, and prepares users for placements with
                AI-powered mock interviews.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button size="lg" onClick={() => navigate('/login')}>
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/app/resume')}>
                  <Upload className="h-4 w-4" /> Upload Resume
                </Button>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400" /> No credit card needed
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-brand-400" /> SOC 2 ready
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 text-amber-400" /> 4.9/5 from 2,100+ users
                </span>
              </div>
            </Reveal>
          </div>

          {/* Hero visual */}
          <Reveal delay={200} className="relative">
            <HeroVisual />
          </Reveal>
        </div>

        {/* stats strip */}
        <Reveal delay={120}>
          <div className="mt-20 grid grid-cols-2 gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 backdrop-blur sm:grid-cols-4 sm:p-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold gradient-text">{s.value}</p>
                <p className="mt-1 text-xs text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge tone="brand">
            <Sparkles className="h-3.5 w-3.5" /> Six AI agents, one toolkit
          </Badge>
          <h2 className="mt-4 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need to go from{' '}
            <span className="gradient-text">learning</span> to{' '}
            <span className="gradient-text">hired</span>
          </h2>
          <p className="mt-4 text-balance text-slate-400">
            Six specialized AI agents work together as one cohesive system — sharing context so
            every recommendation compounds.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={i * 80}>
                <Card hover gradient className="group relative h-full overflow-hidden">
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} shadow-glow`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                    <Badge tone="neutral" className="opacity-0 transition-opacity group-hover:opacity-100">
                      {f.tag}
                    </Badge>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-400">{f.desc}</p>
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand-300 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                    Explore <ArrowRight className="h-4 w-4" />
                  </div>
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/10 blur-2xl transition-opacity group-hover:bg-brand-500/20" />
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge tone="cyan">
            <Zap className="h-3.5 w-3.5" /> How it works
          </Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From resume to offer in four steps
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-5 md:grid-cols-4">
          <div className="absolute left-0 top-12 hidden h-px w-full bg-gradient-to-r from-transparent via-brand-500/40 to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-ink-900 text-sm font-bold gradient-text">
                  {s.n}
                </div>
                <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-brand-600/20 via-violet2-600/10 to-cyan2-600/10 p-10 text-center backdrop-blur-xl lg:p-16">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
            <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-brand-500/30 blur-[100px]" />
            <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-cyan2-500/20 blur-[100px]" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Your dream job isn't a guessing game anymore
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                Join 50,000+ engineers who let AI do the heavy lifting. Get your free readiness
                score in under two minutes.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button size="lg" onClick={() => navigate('/login')}>
                  Get Started Free <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/app')}>
                  Explore Dashboard
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      {/* main glass card */}
      <div className="glass-strong gradient-border relative z-10 rounded-3xl p-6 animate-float">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Placement Readiness</p>
            <p className="text-sm font-medium text-white">Software Engineer · L3</p>
          </div>
          <Badge tone="success">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> On track
          </Badge>
        </div>
        <div className="mt-4 flex items-center justify-center">
          <ProgressRing value={78} label="Readiness" sublabel="+12% this week" size={160} />
        </div>
        <div className="mt-4">
          <p className="mb-1.5 text-xs text-slate-500">Weekly improvement</p>
          <LineChart
            data={[42, 48, 55, 60, 68, 72, 78]}
            labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']}
            color="#22d3ee"
            height={120}
          />
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-6 top-10 z-20 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/90 p-3 shadow-glass backdrop-blur-xl sm:block" style={{ animationDelay: '1s' }}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/20">
            <FileText className="h-4 w-4 text-brand-300" />
          </div>
          <div>
            <p className="text-xs text-slate-500">ATS Score</p>
            <p className="text-sm font-semibold text-white">96 / 100</p>
          </div>
        </div>
      </div>
      <div className="absolute -right-4 bottom-16 z-20 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/90 p-3 shadow-glass backdrop-blur-xl sm:block" style={{ animationDelay: '2s' }}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20">
            <Radar className="h-4 w-4 text-cyan2-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Skill gaps</p>
            <p className="text-sm font-semibold text-white">3 critical</p>
          </div>
        </div>
      </div>
      <div className="absolute right-8 -top-3 z-20 hidden animate-float rounded-2xl border border-white/10 bg-ink-900/90 p-3 shadow-glass backdrop-blur-xl md:block" style={{ animationDelay: '1.5s' }}>
        <div className="flex items-center gap-2">
          <Mic className="h-4 w-4 text-violet2-400" />
          <div>
            <p className="text-xs text-slate-500">Mock score</p>
            <p className="text-sm font-semibold text-white">8.4 / 10</p>
          </div>
        </div>
      </div>
    </div>
  );
}
