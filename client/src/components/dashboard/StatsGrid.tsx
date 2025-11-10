import { cn } from "@/lib/utils";
import type { UserStats } from "@shared/types";
import { Calendar, Clock, Palette, Sparkles } from "lucide-react";

const ICONS = [Calendar, Clock, Sparkles, Palette];

const STAT_CONFIG: { key: keyof UserStats; label: string }[] = [
  { key: "upcomingAppointments", label: "Upcoming" },
  { key: "completedAppointments", label: "Completed" },
  { key: "aiCreatedAppointments", label: "AI-crafted" },
  { key: "averageAppointmentsPerWeek", label: "Avg / week" },
];

type StatsGridProps = {
  stats?: UserStats | null;
  isLoading?: boolean;
};

export function StatsGrid({ stats, isLoading }: StatsGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STAT_CONFIG.map((item, index) => {
        const Icon = ICONS[index];
        const value =
          stats && stats[item.key] !== undefined
            ? stats[item.key]
            : isLoading
            ? "—"
            : "0";

        return (
          <div
            key={item.key}
            className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-primary/60"
          >
            <span className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                  {item.label}
                </p>
                <p className={cn("mt-3 text-3xl font-semibold text-foreground")}>
                  {typeof value === "number" ? value : value}
                </p>
              </div>
              <span className="rounded-2xl border border-primary/30 bg-primary/15 p-3 text-primary">
                <Icon className="h-5 w-5" />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

