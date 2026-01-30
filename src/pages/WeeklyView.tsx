import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { WeeklyStatus, User } from '../types';
import {
  getWeekOptions,
  formatWeekRange,
  getWeekStart,
  getWeekEnd,
  getRelativeWeekLabel,
} from '../utils/weekUtils';
import { getStatusesByDate, getAllUsers } from '../firebase/firestore';
import StatusTable from '../components/status/StatusTable';

export default function WeeklyView() {
  const { statusDate } = useParams<{ statusDate: string }>();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [statuses, setStatuses] = useState<WeeklyStatus[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  const weekOptions = getWeekOptions(12);
  const currentStatusDate = statusDate || weekOptions[0]?.statusDate;

  useEffect(() => {
    async function loadData() {
      if (!currentStatusDate) return;

      setLoading(true);
      try {
        const [statusList, userList] = await Promise.all([
          getStatusesByDate(currentStatusDate),
          getAllUsers(),
        ]);
        setStatuses(statusList);
        setUsers(userList);
      } catch (error) {
        console.error('Failed to load weekly data:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [currentStatusDate]);

  function handleWeekChange(newStatusDate: string) {
    navigate(`/status/week/${newStatusDate}`);
  }

  const weekStart = currentStatusDate ? getWeekStart(currentStatusDate) : '';
  const weekEnd = currentStatusDate ? getWeekEnd(currentStatusDate) : '';

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Weekly Overview</h1>
          {currentStatusDate && (
            <div className="mt-1 flex items-center gap-2">
              <span className="text-gray-600">
                {formatWeekRange(weekStart, weekEnd)}
              </span>
              <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                {getRelativeWeekLabel(currentStatusDate)}
              </span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="week-select" className="text-sm text-gray-600">
            Select Week:
          </label>
          <select
            id="week-select"
            value={currentStatusDate}
            onChange={(e) => handleWeekChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {weekOptions.map((week) => (
              <option key={week.statusDate} value={week.statusDate}>
                {week.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-gray-600">
            {statuses.length} of {users.length} team members submitted
          </div>
          <StatusTable statuses={statuses} users={users} />
        </>
      )}
    </div>
  );
}
