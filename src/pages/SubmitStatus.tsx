import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import type { WeeklyStatusFormData } from '../types';
import { EMPTY_STATUS_FORM } from '../types';
import {
  getStatusDateForWeek,
  formatWeekRange,
  getWeekStart,
  getWeekEnd,
  getRelativeWeekLabel,
} from '../utils/weekUtils';
import {
  saveWeeklyStatus,
  getStatusByUserAndDate,
} from '../firebase/firestore';
import StatusForm from '../components/status/StatusForm';

export default function SubmitStatus() {
  const { firebaseUser, userProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initialData, setInitialData] = useState<WeeklyStatusFormData | null>(
    null
  );
  const [isUpdate, setIsUpdate] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [successMessage, setSuccessMessage] = useState('');

  const statusDate = getStatusDateForWeek();
  const weekStart = getWeekStart(statusDate);
  const weekEnd = getWeekEnd(statusDate);

  useEffect(() => {
    async function loadExistingStatus() {
      if (!firebaseUser) return;

      setLoading(true);
      try {
        const existing = await getStatusByUserAndDate(
          firebaseUser.uid,
          statusDate
        );

        if (existing) {
          setInitialData({
            tasksPerformed:
              existing.tasksPerformed.length > 0
                ? existing.tasksPerformed
                : EMPTY_STATUS_FORM.tasksPerformed,
            challengesFaced:
              existing.challengesFaced.length > 0
                ? existing.challengesFaced
                : EMPTY_STATUS_FORM.challengesFaced,
            nextWeekPlans:
              existing.nextWeekPlans.length > 0
                ? existing.nextWeekPlans
                : EMPTY_STATUS_FORM.nextWeekPlans,
            syncCallTopics:
              existing.syncCallTopics.length > 0
                ? existing.syncCallTopics
                : EMPTY_STATUS_FORM.syncCallTopics,
          });
          setIsUpdate(true);
          if (existing.updatedAt) {
            setLastUpdated(existing.updatedAt.toDate());
          }
        } else {
          setInitialData(EMPTY_STATUS_FORM);
          setIsUpdate(false);
        }
      } catch (error) {
        console.error('Failed to load existing status:', error);
        setInitialData(EMPTY_STATUS_FORM);
      } finally {
        setLoading(false);
      }
    }

    loadExistingStatus();
  }, [firebaseUser, statusDate]);

  async function handleSubmit(data: WeeklyStatusFormData) {
    if (!firebaseUser || !userProfile) return;

    setSaving(true);
    setSuccessMessage('');

    try {
      await saveWeeklyStatus(
        firebaseUser.uid,
        userProfile.name || userProfile.email,
        statusDate,
        data
      );
      setIsUpdate(true);
      setLastUpdated(new Date());
      setSuccessMessage(
        isUpdate
          ? 'Status updated successfully!'
          : 'Status submitted successfully!'
      );

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to save status:', error);
      alert('Failed to save status. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Weekly Status Update
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span className="inline-flex items-center gap-1">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {formatWeekRange(weekStart, weekEnd)}
          </span>
          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
            {getRelativeWeekLabel(statusDate)}
          </span>
        </div>

        {isUpdate && lastUpdated && (
          <p className="mt-2 text-sm text-gray-500">
            Last updated: {lastUpdated.toLocaleString()}
          </p>
        )}
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
          {successMessage}
        </div>
      )}

      {initialData && (
        <StatusForm
          initialData={initialData}
          onSubmit={handleSubmit}
          isLoading={saving}
          isUpdate={isUpdate}
        />
      )}
    </div>
  );
}
