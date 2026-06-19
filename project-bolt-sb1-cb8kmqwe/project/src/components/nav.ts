import {
  LayoutDashboard,
  FileText,
  Radar as RadarIcon,
  Map,
  BookOpen,
  Mic,
  Activity,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
}

export const dashboardNav: NavItem[] = [
  { label: 'Dashboard', path: '/app', icon: LayoutDashboard },
  { label: 'Resume Intelligence', path: '/app/resume', icon: FileText },
  { label: 'Skill Gap Radar', path: '/app/skills', icon: RadarIcon },
  { label: 'Career Roadmap', path: '/app/roadmap', icon: Map },
  { label: 'Learning Navigator', path: '/app/learn', icon: BookOpen },
  { label: 'Interviewer AI', path: '/app/interview', icon: Mic },
  { label: 'Readiness Tracker', path: '/app/readiness', icon: Activity },
];
