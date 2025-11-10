import { Link, useLocation } from "wouter";
import { Calendar, Gauge, MessageSquare, Settings, UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "/dashboard", icon: <Gauge className="h-4 w-4" /> },
  { label: "Appointments", href: "/appointments", icon: <Calendar className="h-4 w-4" /> },
  { label: "AI Assistant", href: "/ai", icon: <MessageSquare className="h-4 w-4" /> },
  { label: "Invites", href: "/invites", icon: <UsersRound className="h-4 w-4" /> },
  { label: "Settings", href: "/settings", icon: <Settings className="h-4 w-4" /> },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden lg:flex h-screen w-72 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-20 items-center gap-3 px-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <span className="font-semibold text-lg">B</span>
        </div>
        <div>
          <p className="font-semibold uppercase tracking-[0.35em] text-xs text-muted-foreground">
            Booking
          </p>
          <h1 className="text-xl font-semibold leading-tight">Timecraft Studio</h1>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-2 px-4">
        {NAV_ITEMS.map((item) => {
          const active = location === item.href || location.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                active
                  ? "bg-primary/15 text-foreground shadow-sm ring-1 ring-primary/40"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "rounded-full bg-secondary p-2 text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground",
                  active && "bg-primary text-primary-foreground"
                )}
              >
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="px-6 pb-8 pt-6">
        <div className="rounded-2xl bg-card border border-border/60 p-4 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">
            Inspired By
          </p>
          <h2 className="mt-2 text-lg font-semibold">Van Gogh Workflow</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Brushstrokes of AI, calendar constellations, and mindful reminders. Keep your time luminous.
          </p>
        </div>
      </div>
    </aside>
  );
}

