import {
  format,
  startOfWeek,
  subWeeks,
  parseISO,
  setDay,
} from 'date-fns';
import { STATUS_MEETING_DAY } from './constants';

/**
 * Get the status date (e.g., Friday) for the week containing the given date.
 * This is used as part of the document ID.
 */
export function getStatusDateForWeek(date: Date = new Date()): string {
  // Get the start of the week (Monday)
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  // Get the status meeting day (e.g., Friday)
  const statusDate = setDay(weekStart, STATUS_MEETING_DAY, { weekStartsOn: 1 });
  return format(statusDate, 'yyyy-MM-dd');
}

/**
 * Get the Monday of the week for a given status date.
 */
export function getWeekStart(statusDate: string): string {
  const date = parseISO(statusDate);
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  return format(weekStart, 'yyyy-MM-dd');
}

/**
 * Get the Friday (or status meeting day) of the week.
 */
export function getWeekEnd(statusDate: string): string {
  const date = parseISO(statusDate);
  const weekStart = startOfWeek(date, { weekStartsOn: 1 });
  const weekEnd = setDay(weekStart, STATUS_MEETING_DAY, { weekStartsOn: 1 });
  return format(weekEnd, 'yyyy-MM-dd');
}

/**
 * Generate the Firestore document ID for a weekly status.
 */
export function generateDocumentId(
  userId: string,
  statusDate: string
): string {
  return `${userId}_${statusDate}`;
}

/**
 * Parse a document ID to extract userId and statusDate.
 */
export function parseDocumentId(docId: string): {
  userId: string;
  statusDate: string;
} {
  const [userId, statusDate] = docId.split('_');
  return { userId, statusDate };
}

/**
 * Format a week range for display (e.g., "Jan 20 - Jan 24, 2026").
 */
export function formatWeekRange(weekStart: string, weekEnd: string): string {
  const start = parseISO(weekStart);
  const end = parseISO(weekEnd);

  const startMonth = format(start, 'MMM');
  const endMonth = format(end, 'MMM');
  const startDay = format(start, 'd');
  const endDay = format(end, 'd');
  const year = format(end, 'yyyy');

  if (startMonth === endMonth) {
    return `${startMonth} ${startDay} - ${endDay}, ${year}`;
  }
  return `${startMonth} ${startDay} - ${endMonth} ${endDay}, ${year}`;
}

/**
 * Format a status date for display (e.g., "Friday, Jan 24, 2026").
 */
export function formatStatusDate(statusDate: string): string {
  const date = parseISO(statusDate);
  return format(date, 'EEEE, MMM d, yyyy');
}

/**
 * Get an array of the last N weeks for the week selector.
 * Returns objects with statusDate, weekStart, weekEnd, and display label.
 */
export function getWeekOptions(count: number = 12): Array<{
  statusDate: string;
  weekStart: string;
  weekEnd: string;
  label: string;
}> {
  const options = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const date = subWeeks(today, i);
    const statusDate = getStatusDateForWeek(date);
    const weekStart = getWeekStart(statusDate);
    const weekEnd = getWeekEnd(statusDate);

    options.push({
      statusDate,
      weekStart,
      weekEnd,
      label: formatWeekRange(weekStart, weekEnd),
    });
  }

  return options;
}

/**
 * Check if a status date is for the current week.
 */
export function isCurrentWeek(statusDate: string): boolean {
  const currentStatusDate = getStatusDateForWeek(new Date());
  return statusDate === currentStatusDate;
}

/**
 * Get a human-readable relative week label.
 */
export function getRelativeWeekLabel(statusDate: string): string {
  const currentStatusDate = getStatusDateForWeek(new Date());
  const current = parseISO(currentStatusDate);
  const target = parseISO(statusDate);

  const diffInDays = Math.round(
    (current.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
  );
  const diffInWeeks = Math.round(diffInDays / 7);

  if (diffInWeeks === 0) return 'This Week';
  if (diffInWeeks === 1) return 'Last Week';
  if (diffInWeeks === -1) return 'Next Week';
  if (diffInWeeks > 0) return `${diffInWeeks} weeks ago`;
  return `In ${Math.abs(diffInWeeks)} weeks`;
}
