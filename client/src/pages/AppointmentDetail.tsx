import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { AppShell } from "@/components/layout/AppShell";
import { getAppointment, deleteAppointment } from "@/services/appointments";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, CalendarClock, MapPin, Users } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

export default function AppointmentDetail({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const appointmentQuery = useQuery({
    queryKey: ["appointment", params.id],
    queryFn: () => getAppointment(params.id),
  });

  const appointment = appointmentQuery.data?.appointment;

  const handleDelete = async () => {
    try {
      await deleteAppointment(params.id);
      toast({
        title: "Appointment removed",
        description: "We’ll let invitees know automatically.",
      });
      navigate("/appointments");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to delete appointment",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    }
  };

  return (
    <AppShell>
      {appointmentQuery.isLoading || !appointment ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
                Appointment
              </p>
              <h1 className="text-3xl font-semibold text-foreground">
                {appointment.title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                {appointment.description || "No extra context"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="rounded-full border-primary/30 text-primary hover:bg-primary/10"
                onClick={() => navigate(`/appointments/${params.id}/edit`)}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                className="rounded-full text-destructive hover:bg-destructive/10"
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>
          </div>

          <Card className="border border-border/60 bg-card/80">
            <CardContent className="grid gap-6 py-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <CalendarClock className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    Schedule
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {format(new Date(appointment.startTime), "EEEE, dd MMM yyyy")}
                    <br />
                    {format(new Date(appointment.startTime), "HH:mm")} –{" "}
                    {format(new Date(appointment.endTime), "HH:mm")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    Location
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {appointment.location || "No location provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="mt-1 h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                    Invites
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {appointmentQuery.data?.invites.length ? (
                      appointmentQuery.data.invites.map((invite) => (
                        <Badge
                          key={invite.id}
                          variant="secondary"
                          className="rounded-full bg-secondary/80 text-xs text-foreground"
                        >
                          {invite.email} — {invite.status}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No collaborators invited.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
                  Status & type
                </p>
                <div className="flex gap-2">
                  <Badge className="rounded-full bg-primary/15 text-primary">
                    {appointment.status}
                  </Badge>
                  <Badge className="rounded-full bg-secondary/70 text-foreground">
                    {appointment.type}
                  </Badge>
                  {appointment.createdByAI && (
                    <Badge className="rounded-full bg-primary/20 text-primary">
                      AI
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border border-border/60 bg-card/80">
              <CardContent className="py-6">
                <h2 className="text-lg font-semibold text-foreground">Reminders</h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {appointmentQuery.data?.reminders.length ? (
                    appointmentQuery.data.reminders.map((reminder) => (
                      <li
                        key={reminder.id}
                        className="rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3"
                      >
                        {format(new Date(reminder.reminderTime), "dd MMM yyyy, HH:mm")} —{" "}
                        {reminder.channel}
                      </li>
                    ))
                  ) : (
                    <li>No reminders scheduled yet.</li>
                  )}
                </ul>
              </CardContent>
            </Card>

            <Card className="border border-border/60 bg-card/80">
              <CardContent className="py-6">
                <h2 className="text-lg font-semibold text-foreground">Timeline</h2>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {appointmentQuery.data?.history.length ? (
                    appointmentQuery.data.history.map((entry) => (
                      <li
                        key={entry.id}
                        className="rounded-2xl border border-border/40 bg-secondary/50 px-4 py-3"
                      >
                        <p className="font-medium text-foreground capitalize">
                          {entry.action}
                        </p>
                        <p>{format(new Date(entry.createdAt), "dd MMM yyyy, HH:mm")}</p>
                      </li>
                    ))
                  ) : (
                    <li>No history yet.</li>
                  )}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </AppShell>
  );
}

