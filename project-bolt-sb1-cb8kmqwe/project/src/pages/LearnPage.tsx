import { useState } from 'react';
import {
  BookOpen,
  Bookmark,
  Check,
  Play,
  Star,
  Clock,
  Flame,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { cn } from '../components/ui/cn';

type Cat = 'All' | 'DSA' | 'Python' | 'AI/ML' | 'Web Dev' | 'Aptitude' | 'Communication';

interface Course {
  title: string;
  cat: Exclude<Cat, 'All'>;
  provider: string;
  rating: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  free: boolean;
  progress: number;
  bookmarked: boolean;
  match: number;
  gradient: string;
}

const courses: Course[] = [
  { title: 'Grokking the Coding Interview', cat: 'DSA', provider: 'DesignGurus', rating: 4.8, duration: '40h', level: 'Intermediate', free: false, progress: 35, bookmarked: true, match: 96, gradient: 'from-brand-500 to-violet2-500' },
  { title: 'Dynamic Programming Mastery', cat: 'DSA', provider: 'Educative', rating: 4.7, duration: '18h', level: 'Advanced', free: false, progress: 0, bookmarked: true, match: 94, gradient: 'from-rose-500 to-amber-500' },
  { title: 'Python for Everybody', cat: 'Python', provider: 'Coursera', rating: 4.9, duration: '24h', level: 'Beginner', free: true, progress: 100, bookmarked: false, match: 78, gradient: 'from-cyan-500 to-brand-500' },
  { title: 'CS50 Intro to CS (Python)', cat: 'Python', provider: 'Harvard / edX', rating: 4.9, duration: '70h', level: 'Beginner', free: true, progress: 12, bookmarked: false, match: 82, gradient: 'from-emerald-500 to-cyan2-500' },
  { title: 'Deep Learning Specialization', cat: 'AI/ML', provider: 'DeepLearning.AI', rating: 4.8, duration: '90h', level: 'Advanced', free: false, progress: 0, bookmarked: false, match: 88, gradient: 'from-violet2-500 to-brand-500' },
  { title: 'Machine Learning Crash Course', cat: 'AI/ML', provider: 'Google', rating: 4.6, duration: '15h', level: 'Intermediate', free: true, progress: 0, bookmarked: true, match: 85, gradient: 'from-amber-500 to-rose-500' },
  { title: 'Full-Stack Open 2026', cat: 'Web Dev', provider: 'Univ. Helsinki', rating: 4.9, duration: '60h', level: 'Intermediate', free: true, progress: 48, bookmarked: false, match: 80, gradient: 'from-brand-500 to-cyan2-500' },
  { title: 'React — The Complete Guide', cat: 'Web Dev', provider: 'Academind', rating: 4.7, duration: '48h', level: 'Intermediate', free: false, progress: 22, bookmarked: true, match: 76, gradient: 'from-cyan-500 to-violet2-500' },
  { title: 'Quantitative Aptitude Pro', cat: 'Aptitude', provider: 'IndiaBix+', rating: 4.5, duration: '20h', level: 'Beginner', free: true, progress: 60, bookmarked: false, match: 72, gradient: 'from-emerald-500 to-brand-500' },
  { title: 'Crack the Behavioral Interview', cat: 'Communication', provider: 'Tech Interview Handbook', rating: 4.8, duration: '8h', level: 'Intermediate', free: true, progress: 0, bookmarked: true, match: 90, gradient: 'from-violet2-500 to-cyan2-500' },
  { title: 'System Design Primer', cat: 'DSA', provider: 'donnemartin (GitHub)', rating: 4.9, duration: '30h', level: 'Advanced', free: true, progress: 18, bookmarked: true, match: 92, gradient: 'from-brand-600 to-violet2-600' },
  { title: 'Data Structures & Algorithms in Python', cat: 'Python', provider: 'Jovian', rating: 4.6, duration: '60h', level: 'Intermediate', free: true, progress: 0, bookmarked: false, match: 81, gradient: 'from-cyan-500 to-emerald-500' },
];

const cats: Cat[] = ['All', 'DSA', 'Python', 'AI/ML', 'Web Dev', 'Aptitude', 'Communication'];

export function LearnPage() {
  const [cat, setCat] = useState<Cat>('All');
  const [list, setList] = useState(courses);

  const filtered = cat === 'All' ? list : list.filter((c) => c.cat === cat);

  const toggleBookmark = (title: string) => {
    setList((p) => p.map((c) => (c.title === title ? { ...c, bookmarked: !c.bookmarked } : c)));
  };

  return (
    <AppShell title="Smart Learning Navigator" subtitle="Curated resources mapped to your skill gaps">
      <PageHeader
        title="Smart Learning Navigator"
        subtitle="AI-ranked resources. Free where possible. Filtered by what you actually need."
        action={
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-1.5">
            <Sparkles className="h-4 w-4 text-brand-300" />
            <span className="text-xs text-slate-400">Ranked by your gaps</span>
          </div>
        }
      />

      {/* summary strip */}
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="py-4 text-center">
          <BookOpen className="mx-auto h-5 w-5 text-brand-300" />
          <p className="mt-1 text-xl font-bold text-white">{list.length}</p>
          <p className="text-xs text-slate-500">Curated</p>
        </Card>
        <Card className="py-4 text-center">
          <Flame className="mx-auto h-5 w-5 text-amber-400" />
          <p className="mt-1 text-xl font-bold text-white">{list.filter((c) => c.free).length}</p>
          <p className="text-xs text-slate-500">Free</p>
        </Card>
        <Card className="py-4 text-center">
          <Bookmark className="mx-auto h-5 w-5 text-violet2-400" />
          <p className="mt-1 text-xl font-bold text-white">{list.filter((c) => c.bookmarked).length}</p>
          <p className="text-xs text-slate-500">Bookmarked</p>
        </Card>
        <Card className="py-4 text-center">
          <TrendingUp className="mx-auto h-5 w-5 text-emerald-400" />
          <p className="mt-1 text-xl font-bold text-white">3</p>
          <p className="text-xs text-slate-500">In progress</p>
        </Card>
      </div>

      {/* filters */}
      <div className="mb-5 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              'rounded-xl border px-4 py-2 text-sm font-medium transition-all',
              cat === c
                ? 'border-brand-400/40 bg-gradient-to-r from-brand-500/20 to-violet2-500/10 text-white shadow-glow'
                : 'border-white/[0.06] bg-white/[0.03] text-slate-400 hover:text-white',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <Card key={course.title} hover className="group flex flex-col p-0 overflow-hidden">
            {/* banner */}
            <div className={cn('relative h-24 bg-gradient-to-br', course.gradient)}>
              <div className="absolute inset-0 bg-grid opacity-30" />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <Badge tone="neutral" className="bg-ink-950/40 backdrop-blur">
                  {course.cat}
                </Badge>
                {course.free ? (
                  <Badge tone="success" className="bg-ink-950/40 backdrop-blur">FREE</Badge>
                ) : (
                  <Badge tone="warning" className="bg-ink-950/40 backdrop-blur">PREMIUM</Badge>
                )}
              </div>
              <button
                onClick={() => toggleBookmark(course.title)}
                className={cn(
                  'absolute right-3 top-12 z-10 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur transition-all',
                  course.bookmarked
                    ? 'border-violet2-400/40 bg-violet2-500/30 text-white'
                    : 'border-white/20 bg-ink-950/50 text-white/70 hover:text-white',
                )}
              >
                <Bookmark className={cn('h-4 w-4', course.bookmarked && 'fill-current')} />
              </button>
            </div>

            <div className="flex flex-1 flex-col p-4">
              <div className="mb-1 flex items-center gap-2">
                <Badge tone="brand" className="text-[10px]">
                  <Sparkles className="h-2.5 w-2.5" /> {course.match}% match
                </Badge>
              </div>
              <h3 className="text-sm font-semibold leading-tight text-white">{course.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{course.provider}</p>

              <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {course.rating}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {course.duration}
                </span>
                <span className="rounded-full border border-white/10 px-1.5 py-0.5">{course.level}</span>
              </div>

              {course.progress > 0 ? (
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-slate-500">
                    <span>{course.progress === 100 ? 'Completed' : 'In progress'}</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan2-400"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ) : null}

              <div className="mt-auto pt-4">
                {course.progress === 100 ? (
                  <Button variant="secondary" size="sm" className="w-full">
                    <Check className="h-4 w-4 text-emerald-400" /> Completed
                  </Button>
                ) : course.progress > 0 ? (
                  <Button size="sm" className="w-full">
                    <Play className="h-4 w-4" /> Continue
                  </Button>
                ) : (
                  <Button variant="secondary" size="sm" className="w-full">
                    <Play className="h-4 w-4" /> Start course
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
