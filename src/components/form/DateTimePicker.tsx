'use client';

type DateTimePickerProps = {
  dateValue: string;
  timeValue: string;
  onDateChange: (value: string) => void;
  onTimeChange: (value: string) => void;
  dateError?: string;
  timeError?: string;
  dateId: string;
  timeId: string;
  required?: boolean;
};

export default function DateTimePicker({
  dateValue,
  timeValue,
  onDateChange,
  onTimeChange,
  dateError,
  timeError,
  dateId,
  timeId,
  required,
}: DateTimePickerProps) {
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <input
          type="date"
          id={dateId}
          value={dateValue}
          onChange={(e) => onDateChange(e.target.value)}
          min={today}
          required={required}
          className={`w-full rounded-button border px-4 py-3 text-sm transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/20 ${
            dateError ? 'border-red-300' : 'border-gray-300'
          }`}
        />
        {dateError && (
          <p className="mt-1 text-sm text-red-500">{dateError}</p>
        )}
      </div>
      <div className="flex-1">
        <select
          id={timeId}
          value={timeValue}
          onChange={(e) => onTimeChange(e.target.value)}
          required={required}
          className={`w-full rounded-button border px-4 py-3 text-sm transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/20 ${
            timeError ? 'border-red-300' : 'border-gray-300'
          }`}
        >
          <option value="">時間帯を選択</option>
          <option value="morning">午前（9:00 - 12:30）</option>
          <option value="afternoon">午後（14:00 - 18:30）</option>
        </select>
        {timeError && (
          <p className="mt-1 text-sm text-red-500">{timeError}</p>
        )}
      </div>
    </div>
  );
}
