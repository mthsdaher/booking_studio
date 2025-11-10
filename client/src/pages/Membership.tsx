import premiumImage from "@assets/generated_images/premium.png";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/SiteHeader";

const PLANS = [
  {
    name: "The Classic",
    price: "USD 29 / month",
    perks: [
      "Priority booking up to 30 days in advance",
      "10% off hair and beard services",
      "Access to seasonal styling products",
      "One complimentary edge-up per month",
    ],
  },
  {
    name: "The Executive",
    price: "USD 49 / month",
    perks: [
      "Unlimited hot towel shaves",
      "Dedicated barber of choice",
      "Complimentary craft lounge drinks",
      "Early access to partner events and drops",
    ],
  },
  {
    name: "The Connoisseur",
    price: "USD 79 / month",
    perks: [
      "Private suite bookings for you + 3 guests",
      "Quarterly grooming kit delivered home",
      "Concierge scheduling & chauffeur on request",
      "Priority access to member-only pop-ups",
    ],
  },
];

export default function Membership() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-16">
        <header className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.45em] text-primary">Premium</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">
              Unlock the full Barber Suite experience.
            </h1>
            <p className="text-sm text-muted-foreground">
              Membership keeps your chair reserved, your grooming curated, and your rewards
              accumulating. Craft the routine that fits your lifestyle and enjoy exclusive partner
              collaborations, events, and service tiers.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border/60 shadow-2xl">
            <img src={premiumImage} alt="Barber Suite membership benefits" className="w-full" />
          </div>
        </header>

        <section className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className="group flex flex-col gap-4 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-xl transition hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/20"
            >
              <div>
                <h2 className="text-xl font-semibold">{plan.name}</h2>
                <p className="mt-1 text-sm text-primary">{plan.price}</p>
              </div>
              <ul className="flex-1 space-y-3 text-sm text-muted-foreground">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                Join now
              </Button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}


