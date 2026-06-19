import { useState, useRef, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Sparkles,
  MessageSquare,
  ListChecks,
  CheckCircle2,
  XCircle,
  Brain,
  TrendingUp,
  Volume2,
  Radio,
} from 'lucide-react';
import { AppShell, PageHeader } from '../components/AppShell';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProgressRing } from '../components/charts/ProgressRing';
import { ProgressBar } from '../components/charts/ProgressBar';
import { cn } from '../components/ui/cn';

interface ChatMsg {
  role: 'ai' | 'user';
  text: string;
  score?: number;
}

const chatHistory: ChatMsg[] = [
  { role: 'ai', text: "Hi Aarav! I'm your AI interviewer today. We'll spend 30 minutes on a System Design question. Ready?" },
  { role: 'user', text: 'Yes, ready to go.' },
  { role: 'ai', text: 'Great. Design a URL shortener like bit.ly that handles 100M URLs/month. Walk me through your approach.', score: undefined },
  { role: 'user', text: 'I\'d start with the API: POST /shorten returns a short code, GET /:code redirects. For storage, a SQL DB mapping code->long URL with an index on the code.' },
  { role: 'ai', text: 'Solid start. How would you generate the short code, and what trade-offs do you consider for read-heavy traffic?', score: 8 },
];

const questions = [
  { id: 1, text: 'Design a rate limiter', score: 7, tag: 'System Design' },
  { id: 2, text: 'Implement LRU Cache', score: 9, tag: 'DSA' },
  { id: 3, text: 'Tell me about a time you failed', score: 6, tag: 'Behavioral' },
  { id: 4, text: 'Design a URL shortener', score: 8, tag: 'System Design' },
];

const scorecard = [
  { label: 'Technical depth', value: 84, color: 'brand' as const },
  { label: 'Communication', value: 76, color: 'cyan' as const },
  { label: 'Problem clarity', value: 88, color: 'violet' as const },
  { label: 'Trade-off awareness', value: 72, color: 'warning' as const },
  { label: 'Confidence', value: 80, color: 'success' as const },
];

interface Quiz {
  q: string;
  options: string[];
  answer: number;
  topic: string;
}

const quizzes: Quiz[] = [
  {
    q: 'Time complexity of inserting into a binary heap?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 1,
    topic: 'DSA',
  },
  {
    q: 'Which data structure backs an LRU cache?',
    options: ['Array + Hash map', 'Doubly linked list + Hash map', 'BST', 'Trie'],
    answer: 1,
    topic: 'DSA',
  },
  {
    q: 'In CAP theorem, which two does a partitioned system guarantee?',
    options: ['C + A', 'C + P', 'A + P', 'All three'],
    answer: 2,
    topic: 'System Design',
  },
  {
    q: 'Best cache eviction policy for skewed access patterns?',
    options: ['FIFO', 'Random', 'LFU', 'LRU'],
    answer: 2,
    topic: 'System Design',
  },
];

const weakTopics = [
  { topic: 'Dynamic Programming', score: 38 },
  { topic: 'System Design', score: 52 },
  { topic: 'Concurrency', score: 45 },
];

export function InterviewPage() {
  const [tab, setTab] = useState<'interview' | 'quiz'>('interview');
  return (
    <AppShell title="Interviewer Simulator AI" subtitle="Practice with an AI that behaves like a real panel">
      <PageHeader
        title="Interviewer Simulator"
        subtitle="Two agents: a live conversational interviewer and a knowledge checker."
      />

      <div className="mb-5 flex gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-1">
        {[
          { id: 'interview' as const, label: 'AI Interview Agent', icon: MessageSquare },
          { id: 'quiz' as const, label: 'Knowledge Assessment', icon: ListChecks },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all',
              tab === t.id
                ? 'bg-gradient-to-r from-brand-600 to-violet2-600 text-white shadow-glow'
                : 'text-slate-400 hover:text-white',
            )}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'interview' ? <InterviewAgent /> : <QuizAgent />}
    </AppShell>
  );
}

function InterviewAgent() {
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>(chatHistory);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: ChatMsg = { role: 'user', text: input };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: 'ai',
          text: "Good reasoning. Now, how would you handle a hot URL that gets thousands of redirects per second? Consider caching layers.",
          score: Math.floor(Math.random() * 3) + 7,
        },
      ]);
    }, 900);
  };

  return (
    <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
      {/* Chat */}
      <Card className="flex h-[600px] flex-col p-0">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet2-500">
                <Brain className="h-4 w-4 text-white" />
              </div>
              <span className={cn('absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ink-900', listening ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500')} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">AI Interviewer</p>
              <p className="text-xs text-slate-500">System Design · Round 1/3</p>
            </div>
          </div>
          <Badge tone="brand">
            <Radio className="h-3 w-3" /> Live session
          </Badge>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m, i) => (
            <div key={i} className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}>
              <div
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                  m.role === 'ai'
                    ? 'bg-gradient-to-br from-brand-500 to-violet2-500'
                    : 'bg-white/[0.06]',
                )}
              >
                {m.role === 'ai' ? <Brain className="h-4 w-4 text-white" /> : <span className="text-xs font-semibold text-slate-300">AR</span>}
              </div>
              <div className={cn('max-w-[78%]', m.role === 'user' && 'items-end')}>
                <div
                  className={cn(
                    'rounded-2xl px-4 py-2.5 text-sm',
                    m.role === 'ai'
                      ? 'rounded-tl-sm bg-white/[0.04] text-slate-200'
                      : 'rounded-tr-sm bg-gradient-to-r from-brand-600 to-violet2-600 text-white',
                  )}
                >
                  {m.text}
                </div>
                {m.score !== undefined && (
                  <div className="mt-1.5 flex items-center gap-2">
                    <Badge tone={m.score >= 8 ? 'success' : m.score >= 6 ? 'warning' : 'error'}>
                      <Sparkles className="h-3 w-3" /> Scored {m.score}/10
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* input */}
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setListening((v) => !v)}
              className={cn(
                'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all',
                listening
                  ? 'border-rose-400/40 bg-rose-500/20 text-rose-300 shadow-glow-cyan animate-pulse'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-300 hover:text-white',
              )}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder={listening ? 'Listening…' : 'Type your answer or use the mic'}
              className="flex-1 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-600 focus:outline-none"
            />
            <Button onClick={send} className="shrink-0">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
            <span className="flex items-center gap-1">
              <Volume2 className="h-3 w-3" /> Voice + text input
            </span>
            <span>Auto-scores each response</span>
          </div>
        </div>
      </Card>

      {/* Right: scorecard + history */}
      <div className="space-y-5">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Live Scorecard</h3>
            <Badge tone="success">Session active</Badge>
          </div>
          <div className="flex justify-center">
            <ProgressRing value={82} label="Overall" sublabel="Live · updating" size={140} />
          </div>
          <div className="mt-4 space-y-3">
            {scorecard.map((s) => (
              <ProgressBar key={s.label} label={s.label} rightLabel={`${s.value}%`} value={s.value} color={s.color} size="sm" />
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 text-base font-semibold text-white">Question History</h3>
          <ol className="space-y-2">
            {questions.map((q) => (
              <li
                key={q.id}
                className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-500/20 text-xs font-bold text-brand-300">
                  {q.id}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-white">{q.text}</p>
                  <Badge tone="neutral" className="mt-0.5">{q.tag}</Badge>
                </div>
                <Badge tone={q.score >= 8 ? 'success' : q.score >= 6 ? 'warning' : 'error'}>
                  {q.score}/10
                </Badge>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}

function QuizAgent() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const quiz = quizzes[current];

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === quiz.answer) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (current < quizzes.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const isLast = current === quizzes.length - 1;
  const pct = Math.round((correctCount / quizzes.length) * 100);

  return (
    <div className="grid gap-5 xl:grid-cols-[1.3fr_1fr]">
      {/* quiz card */}
      <Card>
        <div className="mb-4 flex items-center justify-between">
          <Badge tone="brand">
            <Brain className="h-3 w-3" /> Question {current + 1} / {quizzes.length}
          </Badge>
          <Badge tone={pct >= 70 ? 'success' : 'warning'}>
            {correctCount}/{current + (answered ? 1 : 0)} correct
          </Badge>
        </div>

        <div className="mb-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-cyan2-400 transition-all duration-500"
              style={{ width: `${((current + (answered ? 1 : 0)) / quizzes.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-2 flex items-center gap-2">
          <Badge tone="neutral">{quiz.topic}</Badge>
        </div>
        <h3 className="text-xl font-semibold text-white">{quiz.q}</h3>

        <div className="mt-5 space-y-2.5">
          {quiz.options.map((opt, i) => {
            const isCorrect = i === quiz.answer;
            const show = answered;
            return (
              <button
                key={i}
                onClick={() => choose(i)}
                disabled={answered}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all',
                  !show && 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]',
                  show && isCorrect && 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200',
                  show && !isCorrect && selected === i && 'border-rose-400/40 bg-rose-500/10 text-rose-200',
                  show && !isCorrect && selected !== i && 'border-white/[0.04] bg-white/[0.01] opacity-50',
                )}
              >
                <span
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                    !show && 'border-white/15 text-slate-400',
                    show && isCorrect && 'border-emerald-400 bg-emerald-500 text-white',
                    show && !isCorrect && selected === i && 'border-rose-400 bg-rose-500 text-white',
                  )}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">{opt}</span>
                {show && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                {show && !isCorrect && selected === i && <XCircle className="h-4 w-4 text-rose-400" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-4 animate-fade-up rounded-xl border border-brand-400/20 bg-brand-500/[0.04] p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-300" />
              <p className="text-sm font-medium text-white">
                {selected === quiz.answer ? 'Correct!' : 'Not quite.'}
              </p>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {selected === quiz.answer
                ? 'Well reasoned. The correct answer was highlighted above.'
                : `The correct answer is "${quiz.options[quiz.answer]}". Review the concept and try a related one.`}
            </p>
            {!isLast ? (
              <Button className="mt-3" size="sm" onClick={next}>
                Next question <Sparkles className="h-4 w-4" />
              </Button>
            ) : (
              <div className="mt-3 flex items-center gap-2">
                <Badge tone={pct >= 70 ? 'success' : 'warning'}>Quiz complete · {pct}%</Badge>
                <Button size="sm" variant="secondary" onClick={() => { setCurrent(0); setCorrectCount(0); setSelected(null); setAnswered(false); }}>
                  Retake
                </Button>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* right: instant feedback + weak topics */}
      <div className="space-y-5">
        <Card gradient>
          <div className="mb-3 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-cyan2-400" />
            <h3 className="text-base font-semibold text-white">Instant Feedback</h3>
          </div>
          <div className="flex justify-center">
            <ProgressRing value={pct} label="Accuracy" sublabel={`${correctCount}/${quizzes.length}`} size={130} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.04] p-3 text-center">
              <p className="text-2xl font-bold text-emerald-300">{correctCount}</p>
              <p className="text-xs text-slate-400">Correct</p>
            </div>
            <div className="rounded-xl border border-rose-400/20 bg-rose-500/[0.04] p-3 text-center">
              <p className="text-2xl font-bold text-rose-300">{(current + (answered ? 1 : 0)) - correctCount}</p>
              <p className="text-xs text-slate-400">Wrong</p>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="mb-4 text-base font-semibold text-white">Weak Topic Analysis</h3>
          <div className="space-y-4">
            {weakTopics.map((w) => (
              <div key={w.topic}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-slate-300">{w.topic}</span>
                  <span className="text-slate-500">{w.score}%</span>
                </div>
                <ProgressBar value={w.score} color={w.score < 50 ? 'warning' : 'brand'} size="sm" />
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            <p className="text-xs text-slate-400">
              <span className="font-medium text-brand-300">AI tip:</span> Dynamic Programming is
              your weakest area. Pair the DP roadmap milestone with 2 quizzes/day to flip it green.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
