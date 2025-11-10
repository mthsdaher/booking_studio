import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/layout/AppShell";
import { listInvites, respondInvite } from "@/services/invites";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const STATUS_FILTERS = ["all", "pending", "accepted", "declined"] as const;

export default function Invites() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<(typeof STATUS_FILTERS)[number]>("all");

  const invitesQuery = useQuery({
    queryKey: ["invites", status],
    queryFn: () => listInvites(status === "all" ? undefined : status),
  });

  const respondMutation = useMutation({
    mutationFn: (payload: { id: string; response: "accepted" | "declined" }) =>
      respondInvite(payload.id, { status: payload.response }),
    onSuccess: () => {
      toast({
        title: "Invite updated",
        description: "We’ve let the organiser know.",
      });
      queryClient.invalidateQueries({ queryKey: ["invites"] });
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Unable to update invite",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    },
  });

  return (
    <AppShell>
      <div className="space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Invites
            </p>
            <h1 className="text-3xl font-semibold text-foreground">
              Collaborate with ease
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Accept or decline invites, leave a personal note, and Booking will handle the logistics.
            </p>
          </div>
          <div className="flex gap-2 rounded-full border border-border/60 bg-secondary/60 p-1">
            {STATUS_FILTERS.map((option) => (
              <button
                key={option}
                onClick={() => setStatus(option)}
                className={`rounded-full px-4 py-1 text-sm capitalize transition ${
                  status === option
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg">
          <Table>
            <TableHeader>
              <TableRow className="border-border/40">
                <TableHead>Appointment</TableHead>
                <TableHead>When</TableHead>
                <TableHead>Invited by</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invitesQuery.data?.map((invite) => (
                <TableRow key={invite.id} className="border-border/30">
                  <TableCell className="font-medium text-foreground">
                    {invite.appointment?.title ?? invite.appointmentId}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {invite.appointment?.startTime
                      ? `${format(new Date(invite.appointment.startTime), "dd MMM yyyy, HH:mm")} → ${format(
                          new Date(invite.appointment.endTime),
                          "HH:mm"
                        )}`
                      : "—"}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {invite.invitedBy ?? "Unknown"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`rounded-full px-3 text-xs capitalize ${
                        invite.status === "accepted"
                          ? "bg-primary/15 text-primary"
                          : invite.status === "declined"
                          ? "bg-destructive/15 text-destructive"
                          : "bg-secondary/70 text-foreground"
                      }`}
                    >
                      {invite.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {invite.status === "pending" ? (
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-full border-primary/30 text-primary hover:bg-primary/10"
                          onClick={() =>
                            respondMutation.mutate({ id: invite.id, response: "accepted" })
                          }
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="rounded-full text-destructive hover:bg-destructive/10"
                          onClick={() =>
                            respondMutation.mutate({ id: invite.id, response: "declined" })
                          }
                        >
                          Decline
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">Responded</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {invitesQuery.data?.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-32 text-center text-sm text-muted-foreground"
                  >
                    No invites found. Once collaborators reach out, they’ll appear here.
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

