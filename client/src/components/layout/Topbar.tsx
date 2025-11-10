import { Bell, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

export function Topbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center border-b border-border/60 bg-background/95 px-6 backdrop-blur">
      <div className="relative hidden sm:block">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search appointments, collaborators, ideas…"
          className="w-72 rounded-2xl border border-border/40 bg-secondary/60 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/40"
        />
      </div>

      <div className="ml-auto flex items-center gap-3">
        <Link href="/appointments/new">
          <Button className="rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-md shadow-primary/30 hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />
            New Appointment
          </Button>
        </Link>

        <Button
          variant="ghost"
          size="icon"
          className="rounded-full bg-secondary/60 text-muted-foreground hover:bg-primary hover:text-primary-foreground"
        >
          <Bell className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-3 rounded-full border border-border/60 bg-card px-4 py-2 shadow-sm">
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-tight">
              {user?.fullName ?? "Guest"}
            </span>
            <button
              onClick={logout}
              className="text-xs text-primary hover:underline"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

