import { Lightbulb } from "lucide-react";

type AIHighlightsProps = {
  analysis?: string;
  suggestions?: {
    startTime: string;
    reason: string;
    score: number;
  }[];
};

export function AIHighlights({ analysis, suggestions }: AIHighlightsProps) {
  return (
    <div className="rounded-3xl border border-border/60 bg-card/70 p-6 shadow-inner">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Lightbulb className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Gemini Analysis
          </p>
          <h3 className="text-lg font-semibold text-foreground">Suggested Flow</h3>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">
        {analysis ??
          "Ask Gemini for fresh availability or reminders. We'll archive insights right here."}
      </p>

      {suggestions && suggestions.length > 0 && (
        <ul className="mt-4 space-y-3">
          {suggestions.map((slot) => (
            <li
              key={slot.startTime}
              className="flex items-center justify-between rounded-2xl border border-border/60 bg-secondary/60 px-4 py-3 text-sm text-muted-foreground"
            >
              <div>
                <p className="font-medium text-foreground">
                  {new Date(slot.startTime).toLocaleString([], {
                    weekday: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
                <p className="text-xs">{slot.reason}</p>
              </div>
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary">
                Score {Math.round(slot.score * 100)}%
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

