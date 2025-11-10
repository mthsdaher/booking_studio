import type { AppointmentSummary } from "@shared/types";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

type Props = {
  appointments: AppointmentSummary[];
};

export function UpcomingAppointments({ appointments }: Props) {
  if (!appointments.length) {
    return (
      <div className="rounded-3xl border border-dashed border-border/60 bg-card/40 p-8 text-center text-sm text-muted-foreground">
        <p>No upcoming appointments. Paint a new commitment to begin the flow.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.slice(0, 5).map((appointment) => {
        const start = new Date(appointment.startTime);
        const end = new Date(appointment.endTime);

        return (
          <Link
            key={appointment.id}
            href={`/appointments/${appointment.id}`}
            className="block rounded-3xl border border-border/60 bg-card/70 px-5 py-4 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  {start.toLocaleDateString(undefined, {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <h3 className="mt-2 text-lg font-semibold">{appointment.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {start.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} –{" "}
                  {end.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-primary"
                )}
              >
                <Sparkles className="h-3 w-3" />
                {appointment.createdByAI ? "AI" : "Manual"}
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

