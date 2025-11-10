import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const FAST_FACTS = [
  { label: "Avg. wait", value: "0 min", detail: "Members walk straight in" },
  { label: "Points", value: "+120", detail: "Earned per signature cut" },
  { label: "Upgrades", value: "3x", detail: "More complimentary add-ons" },
];

export function LandingShowcase() {
  return (
    <section className="mt-20 rounded-3xl border border-border/50 bg-secondary/40 p-10 shadow-inner">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Barber Suite Journey
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Command your agenda with the same precision as a flawless fade.
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Choose barbers, explore special combos, and let AI suggest the perfect moment to return.
            No calls, no waiting, no missed spot. Premium members unlock concierge check-in, double
            rewards, and stylist-backed recommendations tailored to your next event.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {FAST_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-border/60 bg-card/80 p-4 text-center shadow-sm"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {fact.label}
                </p>
                <p className="mt-1 text-2xl font-semibold text-foreground">{fact.value}</p>
                <p className="text-xs text-muted-foreground">{fact.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-border/10 bg-gradient-to-br from-primary via-[#f2c532] to-[#d3a800] p-8 shadow-[0_20px_45px_rgba(248,209,47,0.35)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)]" />
          <div className="absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 blur-3xl" />
          <div className="relative flex h-full flex-col justify-between gap-8 text-black">
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full bg-black/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.5em]">
                Book now
              </span>
              <h3 className="text-3xl font-black uppercase leading-tight sm:text-4xl">
                Own the chair.
                <br />
                Stay unstoppable.
              </h3>
              <p className="text-sm text-black/80">
                Secure tomorrow&apos;s slot in under 30 seconds. Members earn bonus points for every
                back-to-back reservation and unlock instant upgrades.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-2xl border border-black/20 bg-black/10 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-black/70">
                Today&apos;s boost • +40 bonus pts on evening cuts
              </div>
              <Button
                asChild
                className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-primary hover:bg-black/90"
              >
                <a href="/book">Book your slot</a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

