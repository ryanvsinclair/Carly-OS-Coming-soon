'use client';

interface TimeSlotPickerProps {
  selectedDate: string;
  selectedTime: string;
  onSelectTime: (time: string) => void;
}

export function TimeSlotPicker({ selectedDate, selectedTime, onSelectTime }: TimeSlotPickerProps) {
  const timeSlots = [
    '9:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {timeSlots.map((time) => (
        <button
          key={time}
          type="button"
          onClick={() => onSelectTime(time)}
          className={`
            px-4 py-2.5 rounded-lg border text-sm font-medium transition-all
            ${selectedTime === time
              ? 'bg-primary text-primary-foreground border-primary'
              : 'border-border hover:bg-muted/50'
            }
          `}
        >
          {time}
        </button>
      ))}
    </div>
  );
}
