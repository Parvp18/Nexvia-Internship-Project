export type IssueStatus = 'backlog' | 'todo' | 'progress' | 'review' | 'done';
export type IssuePriority = 'urgent' | 'high' | 'medium' | 'low';
export type IssueType = 'feature' | 'bug' | 'task' | 'improvement';

export interface Member {
  id: string;
  name: string;
  initials: string;
  role: string;
  color: string;
  online?: boolean;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  status: 'On track' | 'At risk' | 'Paused';
  progress: number;
  issueCount: number;
  dueLabel: string;
  lead: Member;
  accent: string;
}

export interface Issue {
  id: string;
  identifier: string;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  type: IssueType;
  projectKey: string;
  projectName: string;
  assignee: Member;
  dueLabel?: string;
  labels: string[];
  storyPoints: number;
  updatedLabel: string;
  description?: string;
}

export interface ActivityItem {
  id: string;
  actor: Member;
  action: string;
  target: string;
  timestamp: string;
  tone: 'lilac' | 'mint' | 'amber' | 'coral' | 'neutral';
}

export interface OverviewResponse {
  organization: { id: string; name: string; plan: string };
  member: Member;
  projects: Project[];
  issues: Issue[];
  activity: ActivityItem[];
  metrics: {
    completedThisWeek: number;
    openIssues: number;
    cycleTime: string;
    sprintProgress: number;
    sprintLabel: string;
  };
}
