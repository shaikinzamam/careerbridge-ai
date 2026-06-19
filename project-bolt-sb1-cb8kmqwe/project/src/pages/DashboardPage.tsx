import {
  FileText,
  Target,
  Map,
  Activity,
  ArrowRight,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  Award,
  Mic,
  BookOpen,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/charts/ProgressRing';
import { ProgressBar } from '../components/charts/ProgressBar';
import { LineChart } from '../components/charts/LineChart';
import { useRouter } from '../router';

const activity = [
  { icon: FileText, tone: 'brand', title: 'Resume analyzed', desc: 'ATS score improved to 96/100', time: '2h ago' },
  { icon: Mic, tone: 'violet', title: 'Mock interview completed', desc: 'Scored 8.4/10 on System Design', time: '5h ago' },
  { icon: BookOpen, tone: 'cyan', title: 'Course bookmarked', desc: 'Grokking the Coding Interview', time: '1d ago' },
  { icon: CheckCircle2, tone: 'success', title: 'Milestone reached', desc: 'Completed Week 4: Trees & Graphs', time: '2d ago' },
  { icon: Target, tone: 'warning', title: 'Skill gap detected', desc: 'Dynamic Programming · priority High', time: '3d ago' },
];

const skillBars = [
  { label: 'Data Structures', value: 82, color: 'brand' as const },
  { label: 'System Design', value: 64, color: 'cyan' as const },
  { label: 'Algorithms', value: 71, color: 'violet' as const },
  { label: 'Aptitude', value: 88, color: 'success' as const },
];

export function DashboardPage() {
  const { navigate } = useRouter();

  const statCards = [
    { icon: FileText, label: 'Resume Score', value: 96, suffix: '/100', tone: 'brand', delta: '+8', link: '/app/resume' },
    { icon: Target, label: 'Skill Gaps Closed', value: 7, suffix: '/12', tone: 'cyan', delta: '+2', link: '/app/skills' },
    { icon: Map, label: 'Roadmap Progress', value: 64, suffix: '%', tone: 'violet', delta: '+12%', link: '/app/roadmap' },
    { icon: Mic, label: 'Mock Avg Score', value: 8.4, suffix: '/10', tone: 'warning', delta: '+0.6', link: '/app/interview' },
  ];

  return (
    <AppShell title="Dashboard" subtitle="Welcome back, Aarav — here's your week at a glance">
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        {/* Left: stat row + charts */}
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            {statCards.map((s) => {
              const Icon = s.icon;
              return (
                <Card key={s.label} hover className="cursor-pointer" onClick={() => navigate(s.link)}>
                  <div className="flex items-start justify-between">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${toneBg(s.tone)}`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <Badge tone="success">
                      <TrendingUp className="h-3 w-3" /> {s.delta}
                    </Badge>
                  </div>
                  <p className="mt-4 text-3xl font-bold text-white">
                    {s.value}
                    <span className="text-base text-slate-500">{s.suffix}</span>
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{s.label}</p>
                </Card>
              );
            })}
          </div>

          {/* Readiness + weekly chart */}
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Placement Readiness</h3>
                <p className="text-sm text-slate-400">Composite score across all agents</p>
              </div>
              <Badge tone="success">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Trending up
              </Badge>
            </div>
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
              <div className="flex justify-center">
                <ProgressRing value={78} label="Ready" sublabel="+12% this week" size={180} />
              </div>
              <div>
                <p className="mb-2 text-sm text-slate-400">Weekly improvement</p>
                <LineChart
                  data={[42, 48, 55, 60, 68, 72, 78]}
                  labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
                  height={150}
                />
              </div>
            </div>
          </Card>

          {/* Skill mastery */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Skill Mastery</h3>
              <Button variant="ghost" size="sm" onClick={() => navigate('/app/skills')}>
                View radar <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-4">
              {skillBars.map((s) => (
                <ProgressBar
                  key={s.label}
                  label={s.label}
                  rightLabel={`${s.value}%`}
                  value={s.value}
                  color={s.color}
                />
              ))}
            </div>
          </Card>
        </div>

        {/* Right: next action, roadmap progress, activity */}
        <div className="space-y-5">
          {/* next action */}
          <Card gradient className="relative overflow-hidden">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-500/20 blur-2xl" />
            <Badge tone="brand">
              <Sparkles className="h-3 w-3" /> Recommended next action
            </Badge>
            <h3 className="mt-3 text-lg font-semibold text-white">
              Practice 2 Dynamic Programming problems
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Your Skill Radar flagged DP as your highest-impact gap. Closing it lifts your
              readiness score by an estimated +6%.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => navigate('/app/learn')}>
                <BookOpen className="h-4 w-4" /> Open resources
              </Button>
              <Button size="sm" variant="secondary" onClick={() => navigate('/app/interview')}>
                <Mic className="h-4 w-4" /> Mock interview
              </Button>
            </div>
          </Card>

          {/* roadmap progress */}
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Career Roadmap</h3>
              <Button variant="ghost" size="sm" onClick={() => navigate('/app/roadmap')}>
                Open <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Week 4 — Trees & Graphs', done: true },
                { title: 'Week 5 — Dynamic Programming', done: false },
                { title: 'Week 6 — System Design Basics', done: false },
                { title: 'Week 7 — Mock Interviews', done: false },
              ].map((w) => (
                <div key={w.title} className="flex items-center gap-3">
                  {w.done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-slate-600" />
                  )}
                  <span className={`text-sm ${w.done ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                    {w.title}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <ProgressBar value={64} color="brand" size="sm" />
            </div>
          </Card>

          {/* streak + badges */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center">
              <Flame className="mx-auto h-6 w-6 text-amber-400" />
              <p className="mt-2 text-2xl font-bold text-white">14</p>
              <p className="text-xs text-slate-400">Day streak</p>
            </Card>
            <Card className="text-center">
              <Award className="mx-auto h-6 w-6 text-violet2-400" />
              <p className="mt-2 text-2xl font-bold text-white">6</p>
              <p className="text-xs text-slate-400">Badges earned</p>
            </Card>
          </div>

          {/* activity timeline */}
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand-300" />
              <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
            </div>
            <ol className="relative space-y-4 border-l border-white/[0.08] pl-5">
              {activity.map((a, i) => {
                const Icon = a.icon;
                return (
                  <li key={i} className="relative">
                    <span className={`absolute -left-[26px] flex h-5 w-5 items-center justify-center rounded-full ${toneBg(a.tone)}`}>
                      <Icon className="h-3 w-3 text-white" />
                    </span>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-white">{a.title}</p>
                        <p className="text-xs text-slate-400">{a.desc}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 text-[10px] text-slate-500">
                        <Clock className="h-3 w-3" /> {a.time}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function toneBg(tone: string) {
  const map: Record<string, string> = {
    brand: 'bg-gradient-to-br from-brand-500 to-brand-600',
    cyan: 'bg-gradient-to-br from-cyan-500 to-cyan2-600',
    violet: 'bg-gradient-to-br from-violet2-500 to-violet2-600',
    success: 'bg-gradient-to-br from-emerald-500 to-emerald-600',
    warning: 'bg-gradient-to-br from-amber-500 to-amber-600',
    error: 'bg-gradient-to-br from-rose-500 to-rose-600',
  };
  return map[tone] ?? map.brand;
}
