import { Brain, CalendarHeart, Clock8, Sparkles } from "lucide-react";

const FEATURES = [
  {
    icon: <Sparkles className="h-6 w-6" />,
    title: "Pick your barber",
    description:
      "Browse real-time availability, service history, and average seat time for every professional.",
  },
  {
    icon: <Clock8 className="h-6 w-6" />,
    title: "Smart time suggestions",
    description:
      "The assistant learns your preferred cadence and recommends ideal slots ahead of key events.",
  },
  {
    icon: <Brain className="h-6 w-6" />,
    title: "Premium toolkit",
    description:
      "Members unlock progressive discounts, loyalty points, and curated partner experiences.",
  },
  {
    icon: <CalendarHeart className="h-6 w-6" />,
    title: "Tailored reminders",
    description:
      "Receive alerts with product advice, post-cut care tips, and the best moment to return to the chair.",
  },
];

export function LandingFeatures() {
  return (
    <section className="mt-16 grid gap-6 sm:grid-cols-2">
      {FEATURES.map((feature) => (
        <div
          key={feature.title}
          className="group relative overflow-hidden rounded-3xl border border-border/50 bg-card/80 p-6 shadow-lg transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/20"
        >
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-primary/10 to-transparent" />
          </div>
          <div className="relative flex flex-col gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-primary">
              {feature.icon}
            </span>
            <h3 className="text-lg font-semibold">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

