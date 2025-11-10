import { Github, Linkedin } from "lucide-react";

export function LandingFooter() {
  return (
    <footer className="mt-16 flex flex-col gap-4 rounded-3xl border border-border/40 bg-card/50 px-6 py-8 text-sm text-muted-foreground shadow-inner sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Crafted for modern barbershops
        </p>
        <p className="mt-2">
          Booking Barber Suite © {new Date().getFullYear()} — intelligent scheduling for tailored grooming.
        </p>
      </div>
      <div className="flex items-center gap-4 text-muted-foreground">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 hover:text-primary"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 hover:text-primary"
        >
          <Linkedin className="h-4 w-4" />
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

