import { ClinicSchedule } from '@/types';

type ScheduleTableProps = {
  schedule: ClinicSchedule;
  compact?: boolean;
};

const dayLabels: Record<string, string> = {
  mon: '月',
  tue: '火',
  wed: '水',
  thu: '木',
  fri: '金',
  sat: '土',
  sun: '日・祝',
};

function StatusCell({ value }: { value: boolean | 'half' }) {
  if (value === true) return <span className="text-mint-600">○</span>;
  if (value === 'half') return <span className="text-yellow-600">△</span>;
  return <span className="text-gray-400">-</span>;
}

export default function ScheduleTable({ schedule, compact = false }: ScheduleTableProps) {
  const days = Object.entries(schedule.days) as [string, { morning: boolean | 'half'; afternoon: boolean | 'half' }][];

  if (compact) {
    return (
      <div className="text-sm text-text-secondary">
        <p>午前 {schedule.morningHours} / 午後 {schedule.afternoonHours}</p>
        <p className="mt-1">{schedule.closedNote}</p>
        <p>{schedule.saturdayNote}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px] text-center">
          <thead>
            <tr className="border-b-2 border-mint-200">
              <th className="px-3 py-3 text-left text-sm font-medium text-text-secondary" />
              {days.map(([key]) => (
                <th
                  key={key}
                  className={`px-3 py-3 text-sm font-medium ${
                    key === 'sun' ? 'text-red-400' : key === 'sat' ? 'text-blue-400' : 'text-text-secondary'
                  }`}
                >
                  {dayLabels[key]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="px-3 py-3 text-left text-sm font-medium text-text-primary">
                午前<span className="ml-1 text-xs text-text-muted">{schedule.morningHours}</span>
              </td>
              {days.map(([key, day]) => (
                <td key={key} className="px-3 py-3 text-sm font-medium">
                  <StatusCell value={day.morning} />
                </td>
              ))}
            </tr>
            <tr className="border-b border-gray-100">
              <td className="px-3 py-3 text-left text-sm font-medium text-text-primary">
                午後<span className="ml-1 text-xs text-text-muted">{schedule.afternoonHours}</span>
              </td>
              {days.map(([key, day]) => (
                <td key={key} className="px-3 py-3 text-sm font-medium">
                  <StatusCell value={day.afternoon} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="mt-4 space-y-1 text-sm text-text-muted">
        <p>※ {schedule.saturdayNote}</p>
        <p>※ {schedule.closedNote}</p>
      </div>
    </div>
  );
}
