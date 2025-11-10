import bookingImage from "@assets/generated_images/booking.png";
import { CalendarBoard } from "@/components/calendar/CalendarBoard";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

const SERVICES = ["Haircut", "Beard sculpting", "Hot towel ritual", "Color session"];
const BARBERS = ["Lucas Grant", "Maya Blake", "Theo Martinez"];

export default function Book() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
        <header className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.45em] text-primary">Book</p>
            <h1 className="text-4xl font-semibold sm:text-5xl">Secure your chair in seconds.</h1>
            <p className="text-sm text-muted-foreground">
              Choose your ritual, pick a master barber, and confirm the slot that matches your flow.
              Premium members can reserve up to 30 days in advance and enjoy courtesy upgrades on
              every visit.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border/60 shadow-xl">
            <img src={bookingImage} alt="Booking calendar" className="w-full object-cover" />
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-3xl border border-border/60 bg-card/80 p-6 shadow-xl">
            <h2 className="text-xl font-semibold">Choose service & time</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Select defaultValue={SERVICES[0]}>
                <SelectTrigger className="rounded-2xl border-border/50 bg-secondary/60 text-left">
                  <SelectValue placeholder="Service type" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/50 bg-card">
                  {SERVICES.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select defaultValue={BARBERS[0]}>
                <SelectTrigger className="rounded-2xl border-border/50 bg-secondary/60 text-left">
                  <SelectValue placeholder="Barber" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-border/50 bg-card">
                  {BARBERS.map((barber) => (
                    <SelectItem key={barber} value={barber}>
                      {barber}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="mt-6">
              <CalendarBoard selected={selectedDate} onSelect={setSelectedDate} />
            </div>
          </div>

          <aside className="space-y-6 rounded-3xl border border-border/60 bg-card/80 p-6 shadow-xl">
            <h2 className="text-xl font-semibold">Your selection</h2>
            <dl className="space-y-3 text-sm text-muted-foreground">
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Service
                </dt>
                <dd className="text-foreground">Haircut</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Barber
                </dt>
                <dd className="text-foreground">Lucas Grant</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Date
                </dt>
                <dd className="text-foreground">
                  {selectedDate?.toLocaleDateString(undefined, {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                  })}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Time
                </dt>
                <dd className="text-foreground">2:30 PM</dd>
              </div>
            </dl>
            <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              Join now
            </Button>
            <p className="text-xs text-muted-foreground">
              Premium members earn double loyalty points on midweek appointments.
            </p>
          </aside>
        </section>
      </div>
    </div>
  );
}


