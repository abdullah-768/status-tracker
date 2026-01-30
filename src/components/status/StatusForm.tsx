import { useState, useEffect } from 'react';
import type { WeeklyStatusFormData, ProjectEntry } from '../../types';
import { EMPTY_STATUS_FORM } from '../../types';
import { STATUS_SECTIONS } from '../../utils/constants';
import StatusSection from './StatusSection';
import { getProjects } from '../../firebase/firestore';

interface Props {
  initialData?: WeeklyStatusFormData;
  onSubmit: (data: WeeklyStatusFormData) => Promise<void>;
  isLoading: boolean;
  isUpdate: boolean;
}

export default function StatusForm({
  initialData,
  onSubmit,
  isLoading,
  isUpdate,
}: Props) {
  const [formData, setFormData] = useState<WeeklyStatusFormData>(
    initialData || EMPTY_STATUS_FORM
  );
  const [projects, setProjects] = useState<string[]>([]);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  useEffect(() => {
    async function loadProjects() {
      try {
        const projectList = await getProjects();
        setProjects(projectList.map((p) => p.name));
      } catch (error) {
        console.error('Failed to load projects:', error);
      }
    }
    loadProjects();
  }, []);

  function handleSectionChange(
    sectionKey: keyof WeeklyStatusFormData,
    entries: ProjectEntry[]
  ) {
    setFormData((prev) => ({
      ...prev,
      [sectionKey]: entries,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {STATUS_SECTIONS.map((section) => (
        <StatusSection
          key={section.key}
          title={section.label}
          entries={formData[section.key as keyof WeeklyStatusFormData]}
          projects={projects}
          onChange={(entries) =>
            handleSectionChange(section.key as keyof WeeklyStatusFormData, entries)
          }
        />
      ))}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading
            ? 'Saving...'
            : isUpdate
            ? 'Update Status'
            : 'Submit Status'}
        </button>
      </div>
    </form>
  );
}
