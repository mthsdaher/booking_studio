import contactImage from "@assets/generated_images/contactus.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-16 lg:flex-row">
        <section className="flex-1 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-primary">Contact</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Let&apos;s design your next grooming experience.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">
              Have a question about premium tiers, private events, or simply want to reserve the
              lounge for your crew? Drop us a line and our concierges will answer within one
              business hour.
            </p>
          </div>

          <form className="space-y-4 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-2xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input className="rounded-2xl border-border/50 bg-secondary/60" placeholder="Full name" />
              <Input
                className="rounded-2xl border-border/50 bg-secondary/60"
                type="email"
                placeholder="Email address"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                className="rounded-2xl border-border/50 bg-secondary/60"
                placeholder="Phone number"
              />
              <Input
                className="rounded-2xl border-border/50 bg-secondary/60"
                type="text"
                placeholder="Preferred barber"
              />
            </div>
            <Textarea
              rows={5}
              placeholder="How can we help?"
              className="rounded-2xl border-border/50 bg-secondary/60"
            />
            <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              Send message
            </Button>
          </form>
        </section>

        <aside className="flex-1 space-y-8">
          <div className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-lg">
            <h2 className="text-xl font-semibold">Visit Barber Suite</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              123 Gentleman&apos;s Ave, Suite 456
              <br />
              New York, NY 10011
              <br />
              concierge@barbersuite.com
              <br />
              (646) 123-0099
            </p>
            <div className="mt-6 flex gap-3 text-sm">
              <div className="rounded-full border border-border/50 px-3 py-1">Parking included</div>
              <div className="rounded-full border border-border/50 px-3 py-1">Open 7 days</div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border/60 shadow-lg">
            <img
              src={contactImage}
              alt="Barber Suite map and lounge"
              className="h-full w-full object-cover"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}


