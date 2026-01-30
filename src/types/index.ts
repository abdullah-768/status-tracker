import { Timestamp } from 'firebase/firestore';

export interface User {
  uid: string;
  name: string;
  email: string;
  team: string;
  role: 'employee' | 'intern' | 'consultant';
  isInternal: boolean;
  createdAt: Timestamp;
}

export interface ProjectEntry {
  project?: string; // Optional - can be empty for non-project-specific entries
  text: string;
}

export interface WeeklyStatus {
  userId: string;
  userName?: string; // Denormalized for display
  statusDate: string; // e.g., "2026-01-24" (Friday - the status meeting day)
  weekStart: string; // e.g., "2026-01-20" (Monday)
  weekEnd: string; // e.g., "2026-01-24" (Friday)
  tasksPerformed: ProjectEntry[];
  challengesFaced: ProjectEntry[];
  nextWeekPlans: ProjectEntry[];
  syncCallTopics: ProjectEntry[];
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface AppSettings {
  statusMeetingDay: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';
}

export interface Project {
  id: string;
  name: string;
  createdBy: string;
  createdAt: Timestamp;
}

// Form state types (without Timestamps for form handling)
export interface WeeklyStatusFormData {
  tasksPerformed: ProjectEntry[];
  challengesFaced: ProjectEntry[];
  nextWeekPlans: ProjectEntry[];
  syncCallTopics: ProjectEntry[];
}

export const EMPTY_PROJECT_ENTRY: ProjectEntry = {
  project: '',
  text: '',
};

export const EMPTY_STATUS_FORM: WeeklyStatusFormData = {
  tasksPerformed: [{ ...EMPTY_PROJECT_ENTRY }],
  challengesFaced: [{ ...EMPTY_PROJECT_ENTRY }],
  nextWeekPlans: [{ ...EMPTY_PROJECT_ENTRY }],
  syncCallTopics: [{ ...EMPTY_PROJECT_ENTRY }],
};
