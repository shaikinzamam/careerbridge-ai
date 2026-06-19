import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Flag,
  Map,
  Plus,
  Sparkles,
  TrendingUp,
  ChevronRight,
  Lock,
} from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/charts/ProgressBar';
import { cn } from '../components/ui/cn';

interface Task {
  title: string;
  done: boolean;
  hours: number;
}

interface Milestone {
  week: string;
  title: string;
  goal: string;
  status: 'done' | 'active' | 'locked';
  tasks: Task[];
  progress: number;
}

const milestones: Milestone[] = [
  {
    week: 'Week 1',
    title: 'Foundations Reset',
    goal: 'Sharpen core DSA basics & complexity analysis',
    status: 'done',
    progress: 100,
    tasks: [
      { title: 'Big-O notation mastery', done: true, hours: 2 },
      { title: 'Arrays & Strings (15 problems)', done: true, hours: 4 },
      { title: 'Two-pointer patterns', done: true, hours: 3 },
    ],
  },
  {
    week: 'Week 2–3',
    title: 'Data Structures Deep Dive',
    goal: 'Hash maps, stacks, queues, linked lists, heaps',
    status: 'done',
    progress: 100,
    tasks: [
      { title: 'Hash tables internals', done: true, hours: 3 },
      { title: 'Stacks & Monotonic queue', done: true, hours: 4 },
      { title: 'Heaps & priority queues', done: true, hours: 3 },
    ],
  },
  {
    week: 'Week 4',
    title: 'Trees & Graphs',
    goal: 'BST, traversals, BFS/DFS, shortest paths',
    status: 'done',
    progress: 100,
    tasks: [
      { title: 'Tree traversals (5 problems)', done: true, hours: 3 },
      { title: 'Graph BFS/DFS', done: true, hours: 4 },
      { title: 'Dijkstra & A*', done: true, hours: 3 },
    ],
  },
  {
    week: 'Week 5',
    title: 'Dynamic Programming',
    goal: 'Break your highest-impact skill gap',
    status: 'active',
    progress: 33,
    tasks: [
      { title: '1D DP patterns (Knapsack, LIS)', done: true, hours: 4 },
      { title: '2D DP (Matrix, Edit distance)', done: false, hours: 5 },
      { title: 'DP on trees & graphs', done: false, hours: 4 },
      { title: 'Mock DP interview x2', done: false, hours: 2 },
    ],
  },
  {
    week: 'Week 6',
    title: 'System Design Basics',
    goal: 'From single-server to distributed',
    status: 'locked',
    progress: 0,
    tasks: [
      { title: 'Client-server, DNS, load balancers', done: false, hours: 3 },
      { title: 'Caching, CDNs, databases', done: false, hours: 4 },
      { title: 'Design a URL shortener', done: false, hours: 3 },
    ],
  },
  {
    week: 'Week 7',
    title: 'Mock Interview Sprint',
    goal: '5 full mock interviews, behavioral + technical',
    status: 'locked',
    progress: 0,
    tasks: [
      { title: 'Technical mock x3', done: false, hours: 3 },
      { title: 'Behavioral mock x2', done: false, hours: 2 },
      { title: 'Final readiness check', done: false, hours: 1 },
    ],
  },
];

const goals = [
  { label: 'Problems solved', value: 142, target: 200, color: 'brand' as const },
  { label: 'Mock interviews', value: 8, target: 15, color: 'cyan' as const },
  { label: 'Hours invested', value: 64, target: 120, color: 'violet' as const },
];

export function RoadmapPage() {
  const [activeWeek, setActiveWeek] = useState(3);
  const [tasks, setTasks] = useState(milestones);

  const toggle = (mi: number, ti: number) => {
    setTasks((prev) =>
      prev.map((m, i) =>
        i !== mi
          ? m
          : {
              ...m,
              tasks: m.tasks.map((t, j) => (j === ti ? { ...t, done: !t.done } : t)),
            },
      ),
    );
  };

  const totalTasks = tasks.flatMap((m) => m.tasks).length;
  const doneTasks = tasks.flatMap((m) => m.tasks).filter((t) => t.done).length;
  const overall = Math.round((doneTasks / totalTasks) * 100);

  return (
    <AppShell title="Career Roadmap Builder" subtitle="Your personalized path from here to the offer letter">
      <PageHeader
        title="Career Roadmap"
        subtitle="A 7-week sprint to interview-ready. Tap tasks to check them off."
        action={
          <Button size="sm">
            <Plus className="h-4 w-4" /> New milestone
          </Button>
        }
      />

      {/* Overview */}
      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_1fr_1fr_1.4fr]">
        <Card className="text-center">
          <p className="text-xs text-slate-500">Overall progress</p>
          <p className="mt-1 text-3xl font-bold gradient-text">{overall}%</p>
          <p className="mt-1 text-xs text-slate-400">{doneTasks}/{totalTasks} tasks done</p>
        </Card>
        {goals.map((g) => (
          <Card key={g.label}>
            <p className="text-xs text-slate-500">{g.label}</p>
            <p className="mt-1 text-2xl font-bold text-white">
              {g.value}
              <span className="text-sm text-slate-500">/{g.target}</span>
            </p>
            <div className="mt-3">
              <ProgressBar value={(g.value / g.target) * 100} color={g.color} size="sm" />
            </div>
          </Card>
        ))}
        <Card gradient className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet2-500">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">You're on track!</p>
            <p className="text-xs text-slate-400">Complete Week 5 to unlock System Design basics.</p>
          </div>
          <Badge tone="success" className="ml-auto shrink-0">
            <TrendingUp className="h-3 w-3" /> +12%
          </Badge>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        {/* Timeline */}
        <Card>
          <div className="mb-5 flex items-center gap-2">
            <Map className="h-4 w-4 text-brand-300" />
            <h3 className="text-lg font-semibold text-white">Milestones</h3>
          </div>
          <ol className="relative space-y-2 border-l-2 border-white/[0.08] pl-5">
            {tasks.map((m, i) => (
              <li key={i} className="relative">
                <button
                  onClick={() => setActiveWeek(i)}
                  className={cn(
                    'absolute -left-[27px] flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all',
                    m.status === 'done'
                      ? 'border-emerald-400 bg-emerald-500'
                      : m.status === 'active'
                        ? 'border-brand-400 bg-brand-500 shadow-glow'
                        : 'border-slate-600 bg-ink-900',
                  )}
                >
                  {m.status === 'done' && <CheckCircle2 className="h-3 w-3 text-white" />}
                  {m.status === 'active' && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </button>
                <button
                  onClick={() => setActiveWeek(i)}
                  className={cn(
                    'w-full rounded-xl border p-3 text-left transition-all',
                    activeWeek === i
                      ? 'border-brand-400/30 bg-gradient-to-r from-brand-500/10 to-violet2-500/5 shadow-glow'
                      : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15',
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge tone="neutral">{m.week}</Badge>
                      {m.status === 'active' && <Badge tone="brand">Active</Badge>}
                      {m.status === 'locked' && (
                        <span className="flex items-center gap-1 text-[10px] text-slate-500">
                          <Lock className="h-3 w-3" /> Locked
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{m.title}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{m.goal}</p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <ProgressBar value={m.progress} color={m.status === 'done' ? 'success' : 'brand'} size="sm" />
                    <span className="shrink-0 text-[10px] text-slate-500">{m.progress}%</span>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </Card>

        {/* Active milestone detail */}
        <Card>
          {(() => {
            const m = tasks[activeWeek];
            return (
              <>
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge tone="neutral">{m.week}</Badge>
                      {m.status === 'active' && <Badge tone="brand"><Flag className="h-3 w-3" /> In progress</Badge>}
                      {m.status === 'done' && <Badge tone="success">Completed</Badge>}
                      {m.status === 'locked' && <Badge tone="warning"><Lock className="h-3 w-3" /> Locked</Badge>}
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-white">{m.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{m.goal}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold gradient-text">{m.progress}%</p>
                    <p className="text-xs text-slate-500">complete</p>
                  </div>
                </div>

                <div className="mb-4">
                  <ProgressBar value={m.progress} color={m.status === 'done' ? 'success' : 'brand'} />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Weekly tasks
                </p>
                <div className="space-y-2">
                  {m.tasks.map((t, ti) => {
                    const locked = m.status === 'locked';
                    return (
                      <button
                        key={ti}
                        disabled={locked}
                        onClick={() => toggle(activeWeek, ti)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all',
                          locked
                            ? 'cursor-not-allowed border-white/[0.04] bg-white/[0.01] opacity-50'
                            : t.done
                              ? 'border-emerald-400/20 bg-emerald-500/[0.04]'
                              : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15',
                        )}
                      >
                        {locked ? (
                          <Lock className="h-5 w-5 shrink-0 text-slate-600" />
                        ) : t.done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-slate-500" />
                        )}
                        <span className={cn('flex-1 text-sm', t.done ? 'text-slate-500 line-through' : 'text-slate-200')}>
                          {t.title}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-500">
                          <Clock className="h-3 w-3" /> {t.hours}h
                        </span>
                        {!locked && <ChevronRight className="h-4 w-4 text-slate-600" />}
                      </button>
                    );
                  })}
                </div>

                {m.status === 'active' && (
                  <Button className="mt-5 w-full">
                    <Sparkles className="h-4 w-4" /> Continue this week
                  </Button>
                )}
              </>
            );
          })()}
        </Card>
      </div>
    </AppShell>
  );
}
