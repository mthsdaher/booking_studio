import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { StatsGrid } from "@/components/dashboard/StatsGrid";
import { UpcomingAppointments } from "@/components/dashboard/UpcomingAppointments";
import { AIHighlights } from "@/components/dashboard/AIHighlights";
import { CalendarBoard } from "@/components/calendar/CalendarBoard";
import { getUserStats } from "@/services/profile";
import { listAppointments } from "@/services/appointments";
import type { AppointmentSummary } from "@shared/types";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["user-stats"],
    queryFn: getUserStats,
  });

  const { data: appointmentsData, isLoading: appointmentsLoading } = useQuery({
    queryKey: ["appointments", { pageSize: 20, status: "scheduled" }],
    queryFn: () => listAppointments({ pageSize: 20, status: "scheduled" }),
  });

  const busyDates = useMemo(() => {
    if (!appointmentsData?.appointments) return [];
    return appointmentsData.appointments.map((appt) => new Date(appt.startTime));
  }, [appointmentsData]);

  const nextAppointments: AppointmentSummary[] =
    appointmentsData?.appointments.filter(
      (appt) => new Date(appt.startTime) > new Date()
    ) ?? [];

  return (
    <AppShell>
      <div className="space-y-10">
        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Dashboard
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground">
              Welcome back — let’s orchestrate today.
            </h1>
          </div>
          <StatsGrid stats={stats} isLoading={statsLoading} />
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Upcoming appointments
              </h2>
              {!appointmentsLoading && (
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {nextAppointments.length} scheduled
                </p>
              )}
            </div>
            <UpcomingAppointments appointments={nextAppointments} />
          </div>

          <div className="space-y-4">
            <CalendarBoard busyDates={busyDates} />
            <AIHighlights
              analysis={
                stats
                  ? `Your busiest day is ${stats.busiestDayOfWeek ?? "Tuesday"}. Keep mornings clear for focus — Gemini suggests scheduling deep sessions before noon.`
                  : undefined
              }
              suggestions={
                nextAppointments.slice(0, 3).map((appt) => ({
                  startTime: appt.startTime,
                  reason: `Perfect slot for ${appt.type}. Prep ${appt.createdByAI ? "was" : "to be"} guided by AI.`,
                  score: appt.createdByAI ? 0.92 : 0.78,
                })) ?? []
              }
            />
          </div>
        </section>
      </div>
    </AppShell>
  );
}

