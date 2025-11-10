import joinImage from "@assets/generated_images/joinus.png";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Join() {
  const [mode, setMode] = useState<"login" | "signup">("signup");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <div className="mx-auto flex max-w-6xl flex-col overflow-hidden rounded-3xl border border-border/60 bg-card/80 shadow-2xl lg:flex-row">
        <div className="relative hidden flex-1 lg:block">
          <img
            src={joinImage}
            alt="Barber Suite lounge"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-8 left-8 max-w-xs rounded-2xl border border-border/60 bg-background/80 p-4 text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Your style. Your statement.
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-8 p-10">
          <header className="space-y-2">
            <p className="text-xs uppercase tracking-[0.45em] text-primary">Join Barber Suite</p>
            <h1 className="text-3xl font-semibold">Become part of the chair list.</h1>
            <p className="text-sm text-muted-foreground">
              Create an account to manage appointments, track loyalty points, and unlock premium
              rituals crafted for modern gentlemen.
            </p>
          </header>

          <div className="flex items-center gap-4 rounded-full border border-border/60 bg-secondary/60 p-1 text-sm font-semibold">
            <button
              className={`flex-1 rounded-full px-4 py-2 transition ${
                mode === "login" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
              onClick={() => setMode("login")}
              type="button"
            >
              Log in
            </button>
            <button
              className={`flex-1 rounded-full px-4 py-2 transition ${
                mode === "signup" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
              onClick={() => setMode("signup")}
              type="button"
            >
              Sign up
            </button>
          </div>

          <form className="space-y-4">
            {mode === "signup" && (
              <Input
                placeholder="Full name"
                className="rounded-2xl border-border/50 bg-secondary/60"
                autoComplete="name"
              />
            )}
            <Input
              type="email"
              placeholder="Email address"
              className="rounded-2xl border-border/50 bg-secondary/60"
              autoComplete="email"
            />
            <Input
              type="password"
              placeholder="Password"
              className="rounded-2xl border-border/50 bg-secondary/60"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
            />
            {mode === "signup" && (
              <Input
                type="password"
                placeholder="Confirm password"
                className="rounded-2xl border-border/50 bg-secondary/60"
                autoComplete="new-password"
              />
            )}

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-border/60" /> Remember me
              </label>
              <a href="/forgot-password" className="text-primary hover:underline">
                Forgot password?
              </a>
            </div>

            <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              {mode === "login" ? "Log in" : "Create account"}
            </Button>
          </form>

          <div className="text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <button
              className="text-primary hover:underline"
              type="button"
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
            >
              {mode === "login" ? "Sign up instead" : "Log in instead"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


