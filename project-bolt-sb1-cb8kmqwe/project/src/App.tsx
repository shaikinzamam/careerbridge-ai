import { RouterProvider, useRouter } from './router';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { ResumePage } from './pages/ResumePage';
import { SkillsPage } from './pages/SkillsPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LearnPage } from './pages/LearnPage';
import { InterviewPage } from './pages/InterviewPage';
import { ReadinessPage } from './pages/ReadinessPage';

function Routes() {
  const { path } = useRouter();

  if (path === '/login') return <AuthPage />;
  if (path === '/app') return <DashboardPage />;
  if (path === '/app/resume') return <ResumePage />;
  if (path === '/app/skills') return <SkillsPage />;
  if (path === '/app/roadmap') return <RoadmapPage />;
  if (path === '/app/learn') return <LearnPage />;
  if (path === '/app/interview') return <InterviewPage />;
  if (path === '/app/readiness') return <ReadinessPage />;

  return <LandingPage />;
}

function App() {
  return (
    <RouterProvider>
      <Routes />
    </RouterProvider>
  );
}

export default App;
