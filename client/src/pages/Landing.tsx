import { LandingHero } from "@/components/landing/LandingHero";
import { LandingFeatures } from "@/components/landing/LandingFeatures";
import { LandingShowcase } from "@/components/landing/LandingShowcase";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function Landing() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(248,209,47,0.06)_0,_transparent_45%)]" />
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-16">
        <main className="space-y-16">
          <LandingHero />
          <div id="features">
            <LandingFeatures />
          </div>
          <div id="flow">
            <LandingShowcase />
          </div>
        </main>

        <LandingFooter />
      </div>
    </div>
  );
}
