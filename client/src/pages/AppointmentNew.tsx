import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { AppShell } from "@/components/layout/AppShell";
import { AppointmentForm, AppointmentFormValues } from "@/components/appointments/AppointmentForm";
import { createAppointment } from "@/services/appointments";
import { useToast } from "@/hooks/use-toast";
import { AIAssistantPanel } from "@/components/ai/AIAssistantPanel";

export default function AppointmentNew() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<Partial<AppointmentFormValues>>();

  useEffect(() => {
    const stored = sessionStorage.getItem("booking.draft");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setDraft(parsed);
      } catch {
        // ignore parse errors
      } finally {
        sessionStorage.removeItem("booking.draft");
      }
    }
  }, []);

  const handleSubmit = async (values: AppointmentFormValues) => {
    setLoading(true);
    try {
      const startTime = new Date(`${values.date}T${values.startTime}`);
      const endTime = new Date(`${values.date}T${values.endTime}`);

      await createAppointment({
        title: values.title,
        description: values.description,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        location: values.location,
        type: values.type,
        color: values.color,
        invites: values.invites.map((email) => ({ email })),
      });

      toast({
        title: "Appointment created",
        description: "We’ll harmonize invites and reminders automatically.",
      });
      navigate("/appointments");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to create appointment",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              New appointment
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground">
              Compose a new session
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Define the essentials or let Gemini draft the details on the right.
            </p>
          </div>
          <AppointmentForm
            defaultValues={draft}
            onSubmit={handleSubmit}
            submitting={loading}
            submitLabel="Save appointment"
          />
        </section>

        <section className="space-y-4">
          <AIAssistantPanel
            onApplySuggestion={(suggestion) => {
              setDraft((prev) => ({
                ...prev,
                title: suggestion.title ?? prev?.title ?? "",
                description: suggestion.description ?? prev?.description ?? "",
                date: suggestion.date ?? prev?.date ?? "",
                startTime: suggestion.startTime ?? prev?.startTime ?? "09:00",
                endTime: suggestion.endTime ?? prev?.endTime ?? "10:00",
                location: suggestion.location ?? prev?.location,
                invites: suggestion.invites ?? prev?.invites ?? [],
              }));
            }}
          />
        </section>
      </div>
    </AppShell>
  );
}

