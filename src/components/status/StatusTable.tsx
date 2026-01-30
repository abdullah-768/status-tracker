import type { WeeklyStatus, ProjectEntry } from '../../types';
import { STATUS_SECTIONS } from '../../utils/constants';

interface Props {
  statuses: WeeklyStatus[];
  users: { uid: string; name: string }[];
}

export default function StatusTable({ statuses, users }: Props) {
  // Create a map of userId -> status for quick lookup
  const statusMap = new Map<string, WeeklyStatus>();
  statuses.forEach((status) => {
    statusMap.set(status.userId, status);
  });

  function renderEntries(entries: ProjectEntry[] | undefined) {
    if (!entries || entries.length === 0) {
      return <span className="text-gray-400 text-sm italic">No updates</span>;
    }

    return (
      <div className="space-y-2">
        {entries.map((entry, index) => (
          <div key={index}>
            {entry.project && (
              <span className="font-medium text-blue-600">{entry.project}:</span>
            )}
            <p className="text-sm text-gray-700 whitespace-pre-wrap">
              {entry.text}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No users found. Users will appear here after they create their profiles.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 bg-gray-100 border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 min-w-[150px]">
              Section
            </th>
            {users.map((user) => (
              <th
                key={user.uid}
                className="bg-gray-100 border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-900 min-w-[200px]"
              >
                {user.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {STATUS_SECTIONS.map((section) => (
            <tr key={section.key}>
              <td className="sticky left-0 z-10 bg-gray-50 border border-gray-300 px-4 py-3 text-sm font-medium text-gray-900 align-top">
                {section.label}
              </td>
              {users.map((user) => {
                const status = statusMap.get(user.uid);
                const entries = status
                  ? status[section.key as keyof WeeklyStatus]
                  : undefined;

                return (
                  <td
                    key={user.uid}
                    className="bg-white border border-gray-300 px-4 py-3 align-top"
                  >
                    {renderEntries(entries as ProjectEntry[] | undefined)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
