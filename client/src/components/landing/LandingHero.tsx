import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/50 bg-gradient-to-br from-background via-[#101115] to-[#14151a] p-10 text-foreground shadow-2xl">
      <div className="absolute -left-10 top-10 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.45em] text-primary">
            Signature Grooming
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Reserve your signature haircut with premium slots and exclusive perks.
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Book cuts, beard treatments, and advanced services in seconds. Sign up to unlock loyalty points, partner perks, and personalized recommendations.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <div>
              <p className="font-semibold text-foreground">Premium wins</p>
              <ul className="mt-1 space-y-1 text-xs sm:text-sm">
                <li>- Earn 2x points on weekday visits</li>
                <li>- Redeem upgrades like hot towel rituals</li>
                <li>- Early access to drops with partner brands</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3 text-xs sm:text-sm">
              Logged in members can track balance, gift points to friends, and auto-apply rewards at checkout.
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/signup">
              <Button className="rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/35 hover:bg-primary/90">
                Create free account
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="rounded-full border border-border/60 bg-secondary px-6 py-3 text-base font-semibold text-foreground hover:bg-secondary/80"
              >
                I already have an account
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative flex items-center justify-center" />
      </div>
    </section>
  );
}

