export type ZoneId = 'LAB' | 'WORKSHOP' | 'HISTORY' | 'LOUNGE';

export type GameMode = 'STANDARD' | 'GAME_MODE';

export interface PlayerStats {
  name: string;
  role: string;
  loc: number; // Lines of code (e.g. 124000)
  coffee: number; // Cups of coffee consumed
  exp: number; // Level e.g. 99
  avatarUrl: string;
}

export interface ProjectItem {
  id: string;
  nodeCode: string; // e.g. "PRJ_01"
  title: string;
  category: 'Full-Stack' | 'Mobile UI' | 'Data Vis' | 'AI & System';
  description: string;
  fullOverview: string;
  metrics: string;
  techStack: string[];
  status: 'ONLINE' | 'MAINTENANCE' | 'DEPLOYED';
  demoUrl?: string;
  githubUrl?: string;
  imageUrl: string;
  features: string[];
}

export interface SkillTool {
  id: string;
  name: string;
  type: 'FRONTEND' | 'BACKEND' | 'DESIGN';
  subtitle: string;
  levelText: string;
  proficiencyPercent: number;
  iconName: string;
  description: string;
  keyProjects: string[];
}

export interface HistoryMilestone {
  id: string;
  code: string; // e.g. "EXP: 2020-2024"
  title: string;
  subtitle: string; // e.g. "CYBER_CORP INC."
  period: string;
  icon: string;
  description: string;
  details: string[];
  technologies: string[];
  imageUrl?: string;
  isLocked?: boolean;
}

export interface LoungeMessage {
  id: string;
  senderName: string;
  email: string;
  company?: string;
  message: string;
  timestamp: string;
}

export interface SystemLogEntry {
  id: string;
  timestamp: string;
  text: string;
  status: 'OK' | 'INFO' | 'WARN' | 'EXEC';
}
