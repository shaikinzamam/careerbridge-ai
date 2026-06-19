import { Radar as RadarIcon, Sparkles, AlertTriangle, ArrowRight, Target, TrendingUp } from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { RadarChart } from '../components/charts/RadarChart';
import { ProgressBar } from '../components/charts/ProgressBar';
import { useState } from 'react';
import { cn } from '../components/ui/cn';

const axes = ['DSA', 'System Design', 'Algorithms', 'Aptitude', 'Communication', 'Web Dev', 'AI/ML'];

const missingSkills = [
  { name: 'Dynamic Programming', current: 38, target: 80, priority: 'Critical', impact: '+8% readiness' },
  { name: 'System Design', current: 52, target: 85, priority: 'Critical', impact: '+6% readiness' },
  { name: 'Kubernetes', current: 20, target: 65, priority: 'High', impact: '+3% readiness' },
  { name: 'GraphQL', current: 30, target: 60, priority: 'Medium', impact: '+2% readiness' },
  { name: 'Behavioral Interviews', current: 64, target: 85, priority: 'Medium', impact: '+2% readiness' },
];

const recommendations = [
  {
    title: 'Start with Dynamic Programming',
    desc: 'Your biggest delta. Master patterns: Knapsack, LIS, Matrix DP. 2 weeks to close.',
    resource: 'Grokking DP Patterns',
    tone: 'critical',
  },
  {
    title: 'Pair System Design with real architectures',
    desc: 'Read 3 design docs (Uber, Twitter, URL Shortener) and sketch your own.',
    resource: 'System Design Primer (free)',
    tone: 'critical',
  },
  {
    title: 'Light Kubernetes basics',
    desc: "Don't go deep — just enough to talk pods, services, deployments at interview level.",
    resource: 'K8s for Devs (free)',
    tone: 'high',
  },
];

const priorityTone = {
  Critical: 'error',
  High: 'warning',
  Medium: 'brand',
} as const;

export function SkillsPage() {
  const [role, setRole] = useState('SDE · L3');

  return (
    <AppShell title="Skill Gap Radar" subtitle="Current vs. required skills for your target role">
      <PageHeader
        title="Skill Gap Radar"
        subtitle="A live map of where you stand vs. what your target role demands."
        action={
          <div className="flex gap-2">
            {['SDE · L3', 'Frontend', 'Data Scientist'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={cn(
                  'rounded-xl border px-3 py-2 text-xs font-medium transition-all',
                  role === r
                    ? 'border-brand-400/40 bg-brand-500/15 text-white'
                    : 'border-white/[0.06] bg-white/[0.03] text-slate-400 hover:text-white',
                )}
              >
                {r}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
        {/* Radar + summary */}
        <div className="space-y-5">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">Skill Profile — {role}</h3>
                <p className="text-sm text-slate-400">Your current level vs. role benchmark</p>
              </div>
              <Badge tone="brand">
                <RadarIcon className="h-3 w-3" /> Live
              </Badge>
            </div>
            <div className="flex justify-center py-2">
              <RadarChart
                axes={axes}
                size={380}
                series={[
                  { name: 'Target Role', values: [85, 85, 80, 80, 75, 70, 60], color: '#22d3ee' },
                  { name: 'You', values: [82, 52, 71, 88, 64, 76, 45], color: '#818cf8' },
                ]}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/[0.06] pt-4">
              <Stat label="Overall match" value="74%" tone="brand" />
              <Stat label="Skills on track" value="4 / 7" tone="success" />
              <Stat label="Critical gaps" value="2" tone="error" />
            </div>
          </Card>

          {/* Gap summary bars */}
          <Card>
            <h3 className="mb-4 text-lg font-semibold text-white">Gap Summary</h3>
            <div className="space-y-4">
              {axes.map((a, i) => {
                const current = [82, 52, 71, 88, 64, 76, 45][i];
                const target = [85, 85, 80, 80, 75, 70, 60][i];
                const gap = target - current;
                return (
                  <div key={a}>
                    <ProgressBar
                      label={a}
                      rightLabel={`${current}% · gap ${gap > 0 ? '+' : ''}${gap}`}
                      value={current}
                      color={gap > 15 ? 'warning' : gap > 5 ? 'brand' : 'success'}
                      size="sm"
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Missing skills + recommendations */}
        <div className="space-y-5">
          <Card>
            <div className="mb-4 flex items-center gap-2">
              <Target className="h-4 w-4 text-rose-400" />
              <h3 className="text-lg font-semibold text-white">Missing Skills</h3>
            </div>
            <div className="space-y-3">
              {missingSkills.map((s) => (
                <div
                  key={s.name}
                  className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition-colors hover:border-white/15"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{s.name}</p>
                    <Badge tone={priorityTone[s.priority as keyof typeof priorityTone]}>
                      {s.priority}
                    </Badge>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1">
                      <ProgressBar value={s.current} color={s.priority === 'Critical' ? 'warning' : 'brand'} size="sm" />
                    </div>
                    <div className="flex-1">
                      <ProgressBar value={s.target} color="cyan" size="sm" />
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      You {s.current}% · Target {s.target}%
                    </span>
                    <span className="flex items-center gap-1 font-medium text-emerald-400">
                      <TrendingUp className="h-3 w-3" /> {s.impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3 border-t border-white/[0.06] pt-3 text-[10px] text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-brand-500" /> Current
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-cyan2-400" /> Target
              </span>
            </div>
          </Card>

          <Card gradient>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet2-500">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">AI Recommendations</h3>
                <p className="text-xs text-slate-500">Ordered by readiness impact</p>
              </div>
            </div>
            <div className="space-y-3">
              {recommendations.map((r, i) => (
                <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                  <div className="flex items-start gap-2.5">
                    <div
                      className={cn(
                        'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold',
                        r.tone === 'critical' && 'bg-rose-500/20 text-rose-300',
                        r.tone === 'high' && 'bg-amber-500/20 text-amber-300',
                      )}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{r.title}</p>
                      <p className="mt-1 text-xs text-slate-400">{r.desc}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge tone="neutral">
                          <AlertTriangle className="h-3 w-3" /> {r.resource}
                        </Badge>
                        <Button size="sm" variant="ghost" className="px-0">
                          Start <ArrowRight className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button className="mt-4 w-full">
              <Sparkles className="h-4 w-4" /> Generate focused roadmap
            </Button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: 'brand' | 'success' | 'error' }) {
  const toneText = {
    brand: 'text-brand-300',
    success: 'text-emerald-300',
    error: 'text-rose-300',
  }[tone];
  return (
    <div className="text-center">
      <p className={cn('text-2xl font-bold', toneText)}>{value}</p>
      <p className="mt-0.5 text-xs text-slate-500">{label}</p>
    </div>
  );
}
