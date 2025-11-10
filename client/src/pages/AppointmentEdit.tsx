import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { AppShell } from "@/components/layout/AppShell";
import {
  AppointmentForm,
  AppointmentFormValues,
} from "@/components/appointments/AppointmentForm";
import {
  getAppointment,
  updateAppointment,
} from "@/services/appointments";
import { useToast } from "@/hooks/use-toast";
import { useMemo } from "react";
import { Loader2 } from "lucide-react";

export default function AppointmentEdit({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();

  const appointmentQuery = useQuery({
    queryKey: ["appointment", params.id],
    queryFn: () => getAppointment(params.id),
  });

  const mutation = useMutation({
    mutationFn: async (values: AppointmentFormValues) => {
      const startTime = new Date(`${values.date}T${values.startTime}`);
      const endTime = new Date(`${values.date}T${values.endTime}`);
      await updateAppointment(params.id, {
        title: values.title,
        description: values.description,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        location: values.location,
        type: values.type,
        color: values.color,
        invites: values.invites.map((email) => ({ email })),
      });
    },
    onSuccess: () => {
      toast({
        title: "Appointment updated",
        description: "Changes are live and collaborators informed.",
      });
      queryClient.invalidateQueries({ queryKey: ["appointment", params.id] });
      queryClient.invalidateQueries({ queryKey: ["appointments-index"] });
      navigate(`/appointments/${params.id}`);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Failed to update appointment",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    },
  });

  const defaultValues = useMemo<AppointmentFormValues | undefined>(() => {
    if (!appointmentQuery.data) return undefined;
    const { appointment, invites } = appointmentQuery.data;
    return {
      title: appointment.title,
      description: appointment.description ?? "",
      date: appointment.startTime.slice(0, 10),
      startTime: appointment.startTime.slice(11, 16),
      endTime: appointment.endTime.slice(11, 16),
      location: appointment.location ?? "",
      type: appointment.type,
      color: appointment.color,
      invites: invites.map((invite) => invite.email),
    };
  }, [appointmentQuery.data]);

  return (
    <AppShell>
      {appointmentQuery.isLoading || !defaultValues ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Edit appointment
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground">
              Refine the plan
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Adjust the essentials and Booking will handle the rest.
            </p>
          </div>
          <AppointmentForm
            defaultValues={defaultValues}
            onSubmit={(values) => mutation.mutateAsync(values)}
            submitting={mutation.isPending}
            submitLabel="Update appointment"
          />
        </div>
      )}
    </AppShell>
  );
}

