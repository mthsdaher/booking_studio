import { AppShell } from "@/components/layout/AppShell";
import { AIAssistantPanel } from "@/components/ai/AIAssistantPanel";
import { useState } from "react";
import { AppointmentFormValues } from "@/components/appointments/AppointmentForm";
import { CalendarBoard } from "@/components/calendar/CalendarBoard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function AIAssistant() {
  const [draft, setDraft] = useState<Partial<AppointmentFormValues>>();

  return (
    <AppShell>
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
              Gemini Studio
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-foreground">
              Converse with your scheduling muse
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Describe meetings, ask for time suggestions, and export the draft into a full appointment.
            </p>
          </div>
          <AIAssistantPanel
            onApplySuggestion={(suggestion) => {
              setDraft({
                ...draft,
                title: suggestion.title ?? draft?.title ?? "",
                description: suggestion.description ?? draft?.description ?? "",
                date: suggestion.date ?? draft?.date,
                startTime: suggestion.startTime ?? draft?.startTime,
                endTime: suggestion.endTime ?? draft?.endTime,
                location: suggestion.location ?? draft?.location,
                invites: suggestion.invites ?? draft?.invites ?? [],
              });
            }}
          />

          {draft && (
            <div className="rounded-3xl border border-border/60 bg-card/70 p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Latest draft from Gemini
              </h2>
              <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div>
                  <dt className="font-medium text-foreground">Title</dt>
                  <dd>{draft.title || "—"}</dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">When</dt>
                  <dd>
                    {draft.date
                      ? `${draft.date} ${draft.startTime ?? ""} – ${draft.endTime ?? ""}`
                      : "—"}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-foreground">Invites</dt>
                  <dd>{draft.invites?.length ? draft.invites.join(", ") : "—"}</dd>
                </div>
              </dl>
              <Link href="/appointments/new" onClick={() => sessionStorage.setItem("booking.draft", JSON.stringify(draft))}>
                <Button className="mt-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  Send to appointment form
                </Button>
              </Link>
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Sketch availability
          </h2>
          <CalendarBoard />
          <div className="rounded-3xl border border-border/60 bg-secondary/60 p-4 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Tip</p>
            <p className="mt-2">
              Ask Gemini things like “Find a 90 minute deep work block next Wednesday” or “Draft a follow-up call with Lara and João”.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

