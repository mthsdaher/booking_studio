import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { listAppointments, deleteAppointment } from "@/services/appointments";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

const STATUSES = ["scheduled", "completed", "cancelled", "rescheduled"];
const TYPES = ["meeting", "call", "personal", "event", "other"];

export default function Appointments() {
  const { toast } = useToast();
  const [status, setStatus] = useState<string | undefined>();
  const [type, setType] = useState<string | undefined>();
  const [search, setSearch] = useState("");

  const appointmentsQuery = useQuery({
    queryKey: [
      "appointments-index",
      {
        status,
        type,
      },
    ],
    queryFn: () =>
      listAppointments({
        status,
        type,
        pageSize: 200,
      }),
  });

  const filtered =
    appointmentsQuery.data?.appointments.filter((appointment) =>
      appointment.title.toLowerCase().includes(search.trim().toLowerCase())
    ) ?? [];

  const handleDelete = async (id: string) => {
    try {
      await deleteAppointment(id);
      toast({
        title: "Appointment removed",
        description: "We’ve updated your timeline.",
      });
      await appointmentsQuery.refetch();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to delete",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    }
  };

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Appointments
            </p>
            <h1 className="text-3xl font-semibold text-foreground">
              Manage every commitment
            </h1>
          </div>
          <Link href="/appointments/new">
            <Button className="rounded-full bg-primary px-4 text-primary-foreground hover:bg-primary/90">
              New appointment
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Input
            placeholder="Search by title"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-2xl border-border/50 bg-secondary/60"
          />
          <Select
            value={status ?? "all"}
            onValueChange={(value) => setStatus(value === "all" ? undefined : value)}
          >
            <SelectTrigger className="rounded-2xl border-border/50 bg-secondary/60 text-left">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-border/60 bg-card text-foreground">
              <SelectItem value="all">All statuses</SelectItem>
              {STATUSES.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={type ?? "all"}
            onValueChange={(value) => setType(value === "all" ? undefined : value)}
          >
            <SelectTrigger className="rounded-2xl border-border/50 bg-secondary/60 text-left">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-border/60 bg-card text-foreground">
              <SelectItem value="all">All types</SelectItem>
              {TYPES.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg">
          <Table>
            <TableHeader>
              <TableRow className="border-border/40">
                <TableHead>Title</TableHead>
                <TableHead>Schedule</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((appointment) => (
                <TableRow key={appointment.id} className="border-border/30">
                  <TableCell className="font-medium text-foreground">
                    <Link className="hover:underline" href={`/appointments/${appointment.id}`}>
                      {appointment.title}
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {format(new Date(appointment.startTime), "dd MMM yyyy, HH:mm")} —{" "}
                    {format(new Date(appointment.endTime), "HH:mm")}
                  </TableCell>
                  <TableCell className="text-sm capitalize text-muted-foreground">
                    {appointment.status}
                  </TableCell>
                  <TableCell className="text-sm capitalize text-muted-foreground">
                    {appointment.type}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/appointments/${appointment.id}/edit`}>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-full text-primary hover:bg-primary/10"
                        >
                          Edit
                        </Button>
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="rounded-full text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(appointment.id)}
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-32 text-center text-sm text-muted-foreground"
                  >
                    No appointments match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppShell>
  );
}

