import type { ActivityItem, Issue, Member, OverviewResponse, Project } from '../shared/types.js';

export const members: Member[] = [
  { id: 'u-parv', name: 'Parv Patel', initials: 'PP', role: 'Owner', color: '#A49BFF', online: true },
  { id: 'u-maya', name: 'Maya Chen', initials: 'MC', role: 'Product', color: '#68D6B0', online: true },
  { id: 'u-jon', name: 'Jon Bell', initials: 'JB', role: 'Engineering', color: '#E9B86A', online: false },
  { id: 'u-sara', name: 'Sara Kim', initials: 'SK', role: 'Design', color: '#E87B86', online: true },
  { id: 'u-eli', name: 'Eli Turner', initials: 'ET', role: 'Engineering', color: '#79B8FF', online: false },
];

export const projects: Project[] = [
  { id: 'p-nova', key: 'NOVA', name: 'Nova launch', description: 'Coordinate the public release and onboarding loop.', status: 'On track', progress: 72, issueCount: 18, dueLabel: 'Due Mar 28', lead: members[1], accent: '#A49BFF' },
  { id: 'p-mobile', key: 'MOB', name: 'Mobile refresh', description: 'A calmer, faster mobile experience for daily planning.', status: 'At risk', progress: 46, issueCount: 27, dueLabel: 'Due Apr 12', lead: members[3], accent: '#68D6B0' },
  { id: 'p-insights', key: 'INS', name: 'Signal insights', description: 'Make team health visible without adding reporting overhead.', status: 'On track', progress: 31, issueCount: 11, dueLabel: 'Due May 02', lead: members[2], accent: '#E9B86A' },
];

export const issues: Issue[] = [
  { id: 'i-1042', identifier: 'NOVA-1042', title: 'Tighten the first-run workspace tour', status: 'progress', priority: 'high', type: 'feature', projectKey: 'NOVA', projectName: 'Nova launch', assignee: members[0], dueLabel: 'Today', labels: ['onboarding', 'ux'], storyPoints: 5, updatedLabel: '18 min ago', description: 'Reduce the first-run tour to the three moments that make the product immediately useful.' },
  { id: 'i-1038', identifier: 'NOVA-1038', title: 'Instrument invite acceptance rate', status: 'review', priority: 'medium', type: 'improvement', projectKey: 'NOVA', projectName: 'Nova launch', assignee: members[1], dueLabel: 'Tomorrow', labels: ['analytics'], storyPoints: 3, updatedLabel: '42 min ago', description: 'Add a clean event chain from invite sent through workspace activation.' },
  { id: 'i-1029', identifier: 'MOB-1029', title: 'Fix keyboard offset on issue drawer', status: 'todo', priority: 'urgent', type: 'bug', projectKey: 'MOB', projectName: 'Mobile refresh', assignee: members[3], dueLabel: 'Mar 22', labels: ['ios', 'bug'], storyPoints: 2, updatedLabel: '1 hr ago', description: 'The drawer sits underneath the keyboard on smaller viewports when editing a title.' },
  { id: 'i-1017', identifier: 'INS-1017', title: 'Define a useful cycle-time baseline', status: 'backlog', priority: 'low', type: 'task', projectKey: 'INS', projectName: 'Signal insights', assignee: members[4], labels: ['research'], storyPoints: 3, updatedLabel: 'Yesterday', description: 'Align on the baseline window and how we show uncertainty in the report.' },
  { id: 'i-1004', identifier: 'NOVA-1004', title: 'Ship release notes template', status: 'done', priority: 'medium', type: 'feature', projectKey: 'NOVA', projectName: 'Nova launch', assignee: members[2], labels: ['content'], storyPoints: 2, updatedLabel: 'Yesterday', description: 'Create a reusable release note structure for launch and maintenance updates.' },
  { id: 'i-997', identifier: 'MOB-997', title: 'Audit empty state copy', status: 'done', priority: 'low', type: 'improvement', projectKey: 'MOB', projectName: 'Mobile refresh', assignee: members[1], labels: ['copy'], storyPoints: 1, updatedLabel: '2 days ago', description: 'Make empty states direct and actionable across the mobile surfaces.' },
];

export const activity: ActivityItem[] = [
  { id: 'a1', actor: members[1], action: 'moved', target: 'NOVA-1038 to In Review', timestamp: '12 min ago', tone: 'mint' },
  { id: 'a2', actor: members[0], action: 'commented on', target: 'NOVA-1042', timestamp: '18 min ago', tone: 'lilac' },
  { id: 'a3', actor: members[3], action: 'flagged', target: 'MOB-1029 as urgent', timestamp: '1 hr ago', tone: 'coral' },
  { id: 'a4', actor: members[2], action: 'completed', target: 'NOVA-1004', timestamp: 'Yesterday', tone: 'mint' },
  { id: 'a5', actor: members[4], action: 'joined the', target: 'Signal insights project', timestamp: 'Yesterday', tone: 'amber' },
];

export const getOverview = (): OverviewResponse => ({
  organization: { id: 'org-orbit', name: 'Orbit Labs', plan: 'Pro workspace' },
  member: members[0],
  projects,
  issues,
  activity,
  metrics: { completedThisWeek: 24, openIssues: 56, cycleTime: '2.8d', sprintProgress: 68, sprintLabel: 'Sprint 14 · 6 days left' },
});
