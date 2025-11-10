import aboutHero from "@assets/generated_images/aboutus.png";
import kidSpace from "@assets/generated_images/kidspace.png";
import fullShop from "@assets/generated_images/fullbarbershop.png";
import { SiteHeader } from "@/components/layout/SiteHeader";

const BARBERS = [
  {
    name: "Lucas Grant",
    title: "Fade specialist",
    description: "12 years trimming for NBA players and fashion editorials.",
  },
  {
    name: "Maya Blake",
    title: "Color + beard designer",
    description: "Renowned for precision beard sculpting and bespoke color palettes.",
  },
  {
    name: "Theo Martinez",
    title: "Signature shaves",
    description: "Classic straight-razor ritual expert and men’s grooming educator.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
        <header className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.45em] text-primary">Our story</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">The art of grooming.</h1>
            <p className="text-sm text-muted-foreground">
              Barber Suite began as a small loft studio bringing together master barbers, designers,
              and hospitality experts. We believe grooming is a ritual: precise, intentional, and
              tailored. From father-and-son sessions to late-night executive refreshes, every
              detail is choreographed for comfort.
            </p>
            <p className="text-sm text-muted-foreground">
              Our lounge features curated vinyl, craft beverages, and a kid-friendly corner,
              ensuring the entire community feels welcome.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <img src={aboutHero} alt="Barber Suite lounge" className="w-full object-cover" />
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Heritage & community</h2>
            <p className="text-sm text-muted-foreground">
              The Suite hosts monthly grooming workshops, collaborates with local artisans, and
              sponsors creative scholarships. Every haircut supports mentorship programs for young
              barbers pursuing the craft.
            </p>
            <div className="overflow-hidden rounded-3xl border border-border/60 shadow-lg">
              <img src={fullShop} alt="Barber Suite interior" className="w-full object-cover" />
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Family-friendly rituals</h2>
            <p className="text-sm text-muted-foreground">
              Our Kid Cuts studio includes storytelling sessions, styling lessons, and first-cut
              keepsakes, making every visit unforgettable for the little ones.
            </p>
            <div className="overflow-hidden rounded-3xl border border-border/60 shadow-lg">
              <img src={kidSpace} alt="Kid cuts area" className="w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-border/60 bg-card/80 p-8 shadow-xl">
          <h2 className="text-2xl font-semibold">Meet the barbers</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {BARBERS.map((barber) => (
              <div key={barber.name} className="space-y-2 rounded-2xl border border-border/40 p-4">
                <p className="text-lg font-semibold text-primary">{barber.name}</p>
                <p className="text-sm text-foreground">{barber.title}</p>
                <p className="text-xs text-muted-foreground">{barber.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}


