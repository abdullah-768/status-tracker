import { useState } from 'react';
import type { ProjectEntry as ProjectEntryType } from '../../types';
import { EMPTY_PROJECT_ENTRY } from '../../types';
import ProjectEntry from './ProjectEntry';

interface Props {
  title: string;
  entries: ProjectEntryType[];
  projects: string[];
  onChange: (entries: ProjectEntryType[]) => void;
}

export default function StatusSection({
  title,
  entries,
  projects,
  onChange,
}: Props) {
  const [isExpanded, setIsExpanded] = useState(true);

  function handleEntryChange(
    index: number,
    field: 'project' | 'text',
    value: string
  ) {
    const updated = [...entries];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  }

  function handleAddEntry() {
    onChange([...entries, { ...EMPTY_PROJECT_ENTRY }]);
  }

  function handleRemoveEntry(index: number) {
    if (entries.length > 1) {
      const updated = entries.filter((_, i) => i !== index);
      onChange(updated);
    }
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <svg
          className={`w-5 h-5 text-gray-500 transition-transform ${
            isExpanded ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {isExpanded && (
        <div className="p-4 space-y-4">
          {entries.map((entry, index) => (
            <ProjectEntry
              key={index}
              entry={entry}
              index={index}
              projects={projects}
              onChange={handleEntryChange}
              onRemove={handleRemoveEntry}
              canRemove={entries.length > 1}
            />
          ))}

          <button
            type="button"
            onClick={handleAddEntry}
            className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >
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
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add another entry
          </button>
        </div>
      )}
    </div>
  );
}
