import { useState, useCallback } from 'react';
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  X,
  TrendingUp,
  Lightbulb,
  Key,
  Download,
  RefreshCw,
} from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/charts/ProgressRing';
import { ProgressBar } from '../components/charts/ProgressBar';
import { BarChart } from '../components/charts/BarChart';
import { cn } from '../components/ui/cn';

const atsBreakdown = [
  { label: 'Keywords', value: 78, color: 'brand' as const },
  { label: 'Format', value: 92, color: 'cyan' as const },
  { label: 'Impact', value: 84, color: 'violet' as const },
  { label: 'Length', value: 100, color: 'success' as const },
  { label: 'Contact', value: 100, color: 'success' as const },
];

const sectionScores = [
  { label: 'Summary', value: 88, compare: 90 },
  { label: 'Experience', value: 72, compare: 85 },
  { label: 'Projects', value: 95, compare: 80 },
  { label: 'Skills', value: 68, compare: 90 },
  { label: 'Education', value: 100, compare: 95 },
];

const suggestions = [
  {
    type: 'critical',
    title: 'Add quantified metrics to experience',
    desc: '3 of your bullets lack measurable impact. E.g. "Improved latency by 40%" beats "Worked on performance".',
  },
  {
    type: 'warning',
    title: 'Missing 4 high-value keywords',
    desc: 'Add: Kubernetes, System Design, REST APIs, CI/CD — present in 78% of target-role JDs.',
  },
  {
    type: 'improve',
    title: 'Tighten your summary',
    desc: 'Your summary is 6 lines. Recruiters spend 6 seconds — aim for 3 punchy lines max.',
  },
  {
    type: 'good',
    title: 'Projects section is stellar',
    desc: 'Strong quantification, clear tech stack, STAR-format impact. Keep this structure.',
  },
];

const keywords = [
  { word: 'React', found: true, weight: 'High' },
  { word: 'TypeScript', found: true, weight: 'High' },
  { word: 'Node.js', found: true, weight: 'Medium' },
  { word: 'Kubernetes', found: false, weight: 'High' },
  { word: 'System Design', found: false, weight: 'High' },
  { word: 'CI/CD', found: false, weight: 'Medium' },
  { word: 'PostgreSQL', found: true, weight: 'Medium' },
  { word: 'AWS', found: true, weight: 'High' },
  { word: 'GraphQL', found: false, weight: 'Low' },
  { word: 'Docker', found: true, weight: 'Medium' },
];

export function ResumePage() {
  const [dragging, setDragging] = useState(false);
  const [uploaded, setUploaded] = useState(true);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    setUploaded(true);
  }, []);

  return (
    <AppShell title="Resume Intelligence" subtitle="AI-powered resume analysis & optimization">
      <PageHeader
        title="Resume Intelligence Agent"
        subtitle="Deep ATS analysis, keyword matching, and actionable AI rewrites — all in one pass."
        action={
          uploaded ? (
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                <RefreshCw className="h-4 w-4" /> Re-analyze
              </Button>
              <Button size="sm">
                <Download className="h-4 w-4" /> Export report
              </Button>
            </div>
          ) : undefined
        }
      />

      {!uploaded ? (
        <Card gradient className="py-16">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            className={cn(
              'flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all',
              dragging
                ? 'border-brand-400 bg-brand-500/10'
                : 'border-white/15 bg-white/[0.02] hover:border-white/25',
            )}
          >
            <div className="relative">
              <div className="absolute inset-0 animate-pulse-glow rounded-full bg-brand-500/30 blur-xl" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet2-500 shadow-glow">
                <UploadCloud className="h-8 w-8 text-white" />
              </div>
            </div>
            <h3 className="mt-5 text-lg font-semibold text-white">
              {dragging ? 'Drop to analyze' : 'Drag & drop your resume'}
            </h3>
            <p className="mt-1 text-sm text-slate-400">PDF, DOCX up to 10MB. Or browse files.</p>
            <Button className="mt-5" onClick={() => setUploaded(true)}>
              <UploadCloud className="h-4 w-4" /> Browse files
            </Button>
            <p className="mt-4 text-xs text-slate-600">Your file is encrypted at rest. Never shared.</p>
          </div>
        </Card>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
          {/* Left column */}
          <div className="space-y-5">
            {/* upload preview + ATS */}
            <Card className="flex items-center gap-5">
              <div className="flex h-16 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500/20 to-amber-500/20">
                <FileText className="h-6 w-6 text-rose-300" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white">Aarav_Rao_SDE_Resume.pdf</p>
                <p className="text-xs text-slate-500">Analyzed just now · 2 pages · 248 KB</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge tone="success">
                    <CheckCircle2 className="h-3 w-3" /> Parsed
                  </Badge>
                  <Badge tone="brand">ATS-friendly</Badge>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setUploaded(false)}>
                <X className="h-4 w-4" /> Replace
              </Button>
            </Card>

            {/* ATS breakdown */}
            <Card>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">ATS Score Breakdown</h3>
                  <p className="text-sm text-slate-400">How Applicant Tracking Systems read your resume</p>
                </div>
                <Badge tone="success">
                  <TrendingUp className="h-3 w-3" /> +8 this week
                </Badge>
              </div>
              <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
                <ProgressRing value={96} label="ATS Score" sublabel="Excellent" size={150} />
                <div className="space-y-3">
                  {atsBreakdown.map((b) => (
                    <ProgressBar key={b.label} label={b.label} value={b.value} rightLabel={`${b.value}%`} color={b.color} size="sm" />
                  ))}
                </div>
              </div>
            </Card>

            {/* section analysis */}
            <Card>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Section Scores</h3>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-white/15" /> Target
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-r from-brand-500 to-cyan2-400" /> You
                  </span>
                </div>
              </div>
              <BarChart data={sectionScores} height={200} />
            </Card>

            {/* keyword analysis */}
            <Card>
              <div className="mb-4 flex items-center gap-2">
                <Key className="h-4 w-4 text-cyan2-400" />
                <h3 className="text-lg font-semibold text-white">Keyword Analysis</h3>
              </div>
              <p className="mb-4 text-sm text-slate-400">
                Matched against 1,240 SDE job descriptions.
              </p>
              <div className="flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <span
                    key={k.word}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all',
                      k.found
                        ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                        : 'border-rose-400/30 bg-rose-500/10 text-rose-300',
                    )}
                  >
                    {k.found ? <CheckCircle2 className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    {k.word}
                    <span className="opacity-60">· {k.weight}</span>
                  </span>
                ))}
              </div>
            </Card>
          </div>

          {/* Right column — AI suggestions */}
          <div className="space-y-5">
            <Card gradient className="sticky top-24">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet2-500">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">AI Suggestions</h3>
                  <p className="text-xs text-slate-500">4 insights · 2 critical</p>
                </div>
              </div>

              <div className="space-y-3">
                {suggestions.map((s, i) => (
                  <div
                    key={i}
                    className={cn(
                      'rounded-xl border p-3 transition-colors hover:bg-white/[0.04]',
                      s.type === 'critical' && 'border-rose-400/20 bg-rose-500/[0.04]',
                      s.type === 'warning' && 'border-amber-400/20 bg-amber-500/[0.04]',
                      s.type === 'improve' && 'border-brand-400/20 bg-brand-500/[0.04]',
                      s.type === 'good' && 'border-emerald-400/20 bg-emerald-500/[0.04]',
                    )}
                  >
                    <div className="flex items-start gap-2.5">
                      {s.type === 'critical' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />}
                      {s.type === 'warning' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />}
                      {s.type === 'improve' && <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" />}
                      {s.type === 'good' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-white">{s.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">{s.desc}</p>
                        {s.type !== 'good' && (
                          <Button size="sm" variant="ghost" className="mt-2 px-0">
                            Apply AI fix <Sparkles className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-xs text-slate-400">
                  <span className="font-medium text-brand-300">Estimated impact:</span> applying all
                  suggestions boosts your ATS score to an estimated <span className="font-semibold text-white">98/100</span>.
                </p>
              </div>

              <Button className="mt-4 w-full">
                <Sparkles className="h-4 w-4" /> Apply all AI fixes
              </Button>
            </Card>
          </div>
        </div>
      )}
    </AppShell>
  );
}
