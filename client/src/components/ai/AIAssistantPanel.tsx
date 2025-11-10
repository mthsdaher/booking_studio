import { useState } from "react";
import { parseNaturalLanguage, suggestTimes } from "@/services/ai";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

type Suggestion = {
  title?: string;
  description?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  location?: string | null;
  invites?: string[];
};

type Props = {
  onApplySuggestion?: (suggestion: Suggestion) => void;
};

export function AIAssistantPanel({ onApplySuggestion }: Props) {
  const { toast } = useToast();
  const [input, setInput] = useState(
    "Sketch a strategy review with Elise tomorrow at 14h for 45 minutes."
  );
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<{
    draft?: Suggestion;
    clarifications?: string[];
    suggestions?: { startTime: string; endTime: string; score: number; reason: string }[];
  }>();

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const parsed = await parseNaturalLanguage({
        input,
        currentDate: new Date().toISOString(),
      });

      const appointment = parsed.appointment ?? {};
      const draft: Suggestion = {
        title: appointment.title ?? "",
        description: appointment.description ?? "",
        date: appointment.startTime
          ? appointment.startTime.slice(0, 10)
          : undefined,
        startTime: appointment.startTime
          ? appointment.startTime.slice(11, 16)
          : undefined,
        endTime: appointment.endTime ? appointment.endTime.slice(11, 16) : undefined,
        location: appointment.location ?? undefined,
        invites: appointment.participants ?? [],
      };

      const times = await suggestTimes({
        duration: 60,
        dateRange: {
          start: new Date().toISOString().slice(0, 10),
          end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
        },
      }).catch(() => ({ suggestions: [], analysis: "" }));

      setAnalysis({
        draft,
        clarifications: parsed.suggestions,
        suggestions: times.suggestions,
      });

      toast({
        title: "Gemini painted a draft",
        description: "Review the suggestion, tweak it, or apply instantly.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Unable to parse command",
        description:
          error instanceof Error ? error.message : "Please try another prompt.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Gemini Co-creator
          </p>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            Describe your meeting in words
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Booking extracts dates, participants, and context—then suggests the best time slots.
          </p>
        </div>
        <Sparkles className="h-6 w-6 text-primary" />
      </div>

      <Textarea
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="mt-6 h-28 rounded-2xl border-border/50 bg-secondary/60 text-sm"
      />

      <Button
        className="mt-4 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
        onClick={handleGenerate}
        disabled={loading || !input.trim()}
      >
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
        Generate with Gemini
      </Button>

      {analysis?.draft && (
        <div className="mt-6 space-y-4 rounded-2xl border border-border/50 bg-secondary/60 p-4 text-sm text-muted-foreground">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-foreground">Draft summary</h3>
            {onApplySuggestion && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-full border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
                onClick={() => onApplySuggestion(analysis.draft!)}
              >
                Apply details
              </Button>
            )}
          </div>
          <ul className="space-y-2">
            {analysis.draft.title && <li>• <span className="text-foreground font-medium">Title:</span> {analysis.draft.title}</li>}
            {analysis.draft.date && (
              <li>
                • <span className="text-foreground font-medium">When:</span> {analysis.draft.date} {analysis.draft.startTime} –{" "}
                {analysis.draft.endTime}
              </li>
            )}
            {analysis.draft.location && (
              <li>
                • <span className="text-foreground font-medium">Where:</span> {analysis.draft.location}
              </li>
            )}
            {analysis.draft.invites && analysis.draft.invites.length > 0 && (
              <li>
                • <span className="text-foreground font-medium">Invites:</span>{" "}
                {analysis.draft.invites.join(", ")}
              </li>
            )}
          </ul>
        </div>
      )}

      {analysis?.suggestions && analysis.suggestions.length > 0 && (
        <div className="mt-6 rounded-2xl border border-border/50 bg-secondary/60 p-4 text-xs text-muted-foreground">
          <p className="mb-2 text-sm font-semibold text-foreground">Time suggestions</p>
          <ul className="space-y-2">
            {analysis.suggestions.map((slot) => (
              <li key={slot.startTime}>
                <span className="text-foreground">
                  {new Date(slot.startTime).toLocaleString([], {
                    weekday: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>{" "}
                — {slot.reason} <span className="text-primary">({Math.round(slot.score * 100)}% fit)</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

