import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { cn } from "@/lib/utils";

type CalendarBoardProps = {
  selected?: Date;
  onSelect?: (date?: Date) => void;
  busyDates?: Date[];
};

export function CalendarBoard({ selected, onSelect, busyDates = [] }: CalendarBoardProps) {
  return (
    <div className="rounded-3xl border border-border/60 bg-card/70 p-4 shadow-lg">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={onSelect}
        className="rdp-booking"
        modifiers={{
          busy: busyDates,
        }}
      />
    </div>
  );
}

