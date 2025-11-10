import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "wouter";

const LEFT_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const RIGHT_LINKS = [
  { label: "Booking", href: "/book" },
  { label: "Membership", href: "/membership" },
  { label: "Join", href: "/join" },
];

export function SiteHeader() {
  const { user } = useAuth();
  const [location] = useLocation();

  const renderLink = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={`rounded-full px-3 py-1 text-sm transition ${
        location === href ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <nav className="flex items-center gap-4">{LEFT_LINKS.map((link) => renderLink(link.href, link.label))}</nav>

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-primary text-primary-foreground">
            <span className="font-semibold text-xl">B</span>
          </div>
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.45em] text-muted-foreground">Booking</p>
            <p className="text-sm font-semibold text-foreground">Barber Suite</p>
          </div>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-4 md:flex">
            {RIGHT_LINKS.map((link) => renderLink(link.href, link.label))}
          </nav>
          <div className="flex items-center gap-3">
            {user ? (
              <Link href="/dashboard">
                <Button variant="outline" className="rounded-full border border-border/60">
                  Dashboard
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="rounded-full px-4 text-sm">
                    Sign in
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="rounded-full bg-primary px-4 text-sm text-primary-foreground shadow-primary/30 hover:bg-primary/90">
                    Create account
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}


