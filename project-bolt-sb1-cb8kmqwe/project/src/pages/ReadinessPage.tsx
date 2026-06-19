import {
  Activity,
  Award,
  Flame,
  Target,
  TrendingUp,
  CheckCircle2,
  Circle,
  Trophy,
  Zap,
  Star,
  Shield,
  Crown,
  Rocket,
} from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/charts/ProgressRing';
import { ProgressBar } from '../components/charts/ProgressBar';
import { LineChart } from '../components/charts/LineChart';
import { cn } from '../components/ui/cn';

const skills = [
  { label: 'Data Structures', value: 82, mastery: 'Proficient' },
  { label: 'Algorithms', value: 71, mastery: 'Proficient' },
  { label: 'System Design', value: 64, mastery: 'Developing' },
  { label: 'Dynamic Programming', value: 38, mastery: 'Beginner' },
  { label: 'Aptitude', value: 88, mastery: 'Expert' },
  { label: 'Communication', value: 74, mastery: 'Proficient' },
  { label: 'Web Development', value: 76, mastery: 'Proficient' },
  { label: 'AI/ML', value: 45, mastery: 'Beginner' },
];

const badges = [
  { icon: Flame, name: '14-Day Streak', desc: 'Two weeks strong', tone: 'from-amber-500 to-rose-500', earned: true },
  { icon: Trophy, name: 'DSA Master', desc: 'Solved 100 problems', tone: 'from-brand-500 to-violet2-500', earned: true },
  { icon: Zap, name: 'Mock Champion', desc: '10 mock interviews', tone: 'from-cyan-500 to-brand-500', earned: true },
  { icon: Star, name: 'Resume Pro', desc: 'ATS 95+ achieved', tone: 'from-emerald-500 to-cyan2-500', earned: true },
  { icon: Shield, name: 'Gap Closer', desc: 'Closed 5 critical gaps', tone: 'from-violet2-500 to-brand-500', earned: true },
  { icon: Crown, name: 'Interview Ready', desc: 'Reach 90% readiness', tone: 'from-amber-500 to-violet2-500', earned: false },
  { icon: Rocket, name: 'Launch Day', desc: 'Land your first offer', tone: 'from-rose-500 to-violet2-500', earned: false },
];

const goals = [
  { title: 'Complete DP milestone', done: false, progress: 33 },
  { title: 'Reach 90% readiness', done: false, progress: 78 },
  { title: 'Solve 200 problems', done: false, progress: 71 },
  { title: 'Finish 15 mock interviews', done: false, progress: 53 },
  { title: 'Pass ATS 95+ (done)', done: true, progress: 100 },
  { title: 'Complete Week 4 (done)', done: true, progress: 100 },
];

export function ReadinessPage() {
  const weeklyData = [42, 48, 51, 58, 55, 63, 67, 70, 72, 75, 73, 78];
  const weeklyLabels = ['W1', '', 'W3', '', 'W5', '', 'W7', '', 'W9', '', 'W11', 'Now'];
  const earned = badges.filter((b) => b.earned).length;

  return (
    <AppShell title="Readiness Tracker" subtitle="One number that tells you when you're interview-ready">
      <PageHeader
        title="Readiness Tracker"
        subtitle="Composite score across resume, skills, roadmap, and interview performance."
      />

      {/* Hero readiness */}
      <Card gradient className="mb-5 overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="grid items-center gap-6 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex justify-center">
            <ProgressRing value={78} label="Interview Ready" sublabel="+12% this month" size={200} />
          </div>
          <div>
            <Badge tone="success">
              <TrendingUp className="h-3 w-3" /> On track for goal
            </Badge>
            <h2 className="mt-3 text-2xl font-bold text-white">You're 12% away from green</h2>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Close your DP and System Design gaps to push past 90%. At your current pace, you'll
              hit interview-ready status in approximately <span className="font-semibold text-white">3 weeks</span>.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <MiniStat label="Streak" value="14d" icon={Flame} />
              <MiniStat label="Badges" value={`${earned}/${badges.length}`} icon={Award} />
              <MiniStat label="Goals" value="2/6" icon={Target} />
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
              <p className="text-xs text-slate-500">Next milestone</p>
              <p className="mt-1 text-lg font-semibold text-white">85% Readiness</p>
              <div className="mt-2">
                <ProgressBar value={78} color="brand" size="sm" />
              </div>
              <Button size="sm" className="mt-3 w-full">
                <Activity className="h-4 w-4" /> Run check
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        {/* Left: skill mastery + weekly chart */}
        <div className="space-y-5">
          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Skill Mastery</h3>
                <p className="text-sm text-slate-400">Breakdown across all tracked domains</p>
              </div>
              <Badge tone="brand">8 domains</Badge>
            </div>
            <div className="space-y-4">
              {skills.map((s) => (
                <div key={s.label} className="flex items-center gap-4">
                  <span className="w-40 shrink-0 text-sm text-slate-300">{s.label}</span>
                  <div className="flex-1">
                    <ProgressBar
                      value={s.value}
                      color={s.value >= 75 ? 'success' : s.value >= 50 ? 'brand' : 'warning'}
                      size="sm"
                    />
                  </div>
                  <span className="w-12 shrink-0 text-right text-xs text-slate-400">{s.value}%</span>
                  <Badge
                    tone={s.value >= 85 ? 'success' : s.value >= 50 ? 'brand' : 'warning'}
                    className="hidden w-24 shrink-0 justify-center sm:flex"
                  >
                    {s.mastery}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Weekly Improvement</h3>
                <p className="text-sm text-slate-400">Last 12 weeks of readiness growth</p>
              </div>
              <Badge tone="success">
                <TrendingUp className="h-3 w-3" /> +36% since start
              </Badge>
            </div>
            <LineChart data={weeklyData} labels={weeklyLabels} height={200} color="#22d3ee" />
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-4">
              <MiniStat label="Best week" value="+9%" icon={Star} />
              <MiniStat label="Avg / week" value="+3%" icon={Activity} />
              <MiniStat label="Trend" value="Upward" icon={TrendingUp} />
            </div>
          </Card>
        </div>

        {/* Right: badges + goals */}
        <div className="space-y-5">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Achievement Badges</h3>
              <Badge tone="violet">{earned} earned</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((b) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.name}
                    className={cn(
                      'rounded-xl border p-3 text-center transition-all',
                      b.earned
                        ? 'border-white/[0.08] bg-white/[0.03] hover:-translate-y-0.5'
                        : 'border-white/[0.04] bg-white/[0.01] opacity-50',
                    )}
                  >
                    <div
                      className={cn(
                        'mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br shadow-glow',
                        b.earned ? b.tone : 'from-slate-700 to-slate-800',
                      )}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-white">{b.name}</p>
                    <p className="text-[10px] text-slate-500">{b.desc}</p>
                    {!b.earned && (
                      <span className="mt-1 inline-block text-[9px] uppercase tracking-wider text-slate-600">
                        Locked
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>

          <Card>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Goal Completion</h3>
              <Badge tone="brand">2 / 6</Badge>
            </div>
            <ul className="space-y-3">
              {goals.map((g) => (
                <li key={g.title} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    {g.done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-slate-600" />
                    )}
                    <span className={cn('text-sm flex-1', g.done ? 'text-slate-500 line-through' : 'text-slate-200')}>
                      {g.title}
                    </span>
                    <span className="text-xs text-slate-500">{g.progress}%</span>
                  </div>
                  {!g.done && <ProgressBar value={g.progress} color="brand" size="sm" />}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function MiniStat({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Flame }) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-brand-300" />
      <p className="mt-1 text-base font-bold text-white">{value}</p>
      <p className="text-[10px] text-slate-500">{label}</p>
    </div>
  );
}
