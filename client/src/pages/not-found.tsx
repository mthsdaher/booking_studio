import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Wand2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background px-4">
      <Card className="w-full max-w-lg border border-border/60 bg-card shadow-2xl">
        <CardContent className="flex flex-col items-center gap-6 py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Wand2 className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-foreground">404 — Lost in the atelier</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              The canvas you’re looking for hasn’t been painted yet. Let’s guide you back to your workspace.
            </p>
          </div>
          <Link href="/dashboard">
            <Button className="rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">
              Return to dashboard
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
