import type { ProjectEntry as ProjectEntryType } from '../../types';

interface Props {
  entry: ProjectEntryType;
  index: number;
  projects: string[];
  onChange: (index: number, field: 'project' | 'text', value: string) => void;
  onRemove: (index: number) => void;
  canRemove: boolean;
}

export default function ProjectEntry({
  entry,
  index,
  projects,
  onChange,
  onRemove,
  canRemove,
}: Props) {
  return (
    <div className="flex gap-3 items-start">
      <div className="flex-1 space-y-2">
        <input
          type="text"
          value={entry.project || ''}
          onChange={(e) => onChange(index, 'project', e.target.value)}
          placeholder="Project name (optional)"
          list={`projects-${index}`}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        <datalist id={`projects-${index}`}>
          {projects.map((p) => (
            <option key={p} value={p} />
          ))}
        </datalist>
        <textarea
          value={entry.text}
          onChange={(e) => onChange(index, 'text', e.target.value)}
          placeholder="Enter details..."
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
        />
      </div>
      {canRemove && (
        <button
          type="button"
          onClick={() => onRemove(index)}
          className="mt-2 p-2 text-gray-400 hover:text-red-500 transition-colors"
          title="Remove entry"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
