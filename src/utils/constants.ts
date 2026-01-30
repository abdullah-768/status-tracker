// Status meeting day configuration
// 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
export const STATUS_MEETING_DAY = 5; // Friday

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const STATUS_SECTIONS = [
  { key: 'tasksPerformed', label: 'Tasks Performed' },
  { key: 'challengesFaced', label: 'Challenges Faced' },
  { key: 'nextWeekPlans', label: "Next Week's Plans" },
  { key: 'syncCallTopics', label: 'Challenges to Discuss in Sync Call' },
] as const;

export type StatusSectionKey = (typeof STATUS_SECTIONS)[number]['key'];

export const TEAMS = [
  'Backend',
  'Frontend',
  'DevOps',
  'QA',
  'Design',
  'Product',
  'Other',
] as const;
