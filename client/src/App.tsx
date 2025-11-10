import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import Dashboard from "@/pages/Dashboard";
import Appointments from "@/pages/Appointments";
import AppointmentNew from "@/pages/AppointmentNew";
import AppointmentDetail from "@/pages/AppointmentDetail";
import AppointmentEdit from "@/pages/AppointmentEdit";
import AIAssistant from "@/pages/AIAssistant";
import Invites from "@/pages/Invites";
import Settings from "@/pages/Settings";
import Contact from "@/pages/Contact";
import Membership from "@/pages/Membership";
import About from "@/pages/About";
import Book from "@/pages/Book";
import Join from "@/pages/Join";
import NotFound from "@/pages/not-found";
import { AuthProvider } from "@/providers/AuthProvider";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticating } = useAuth();
  const [, navigate] = useLocation();

  useEffect(() => {
    if (!isAuthenticating && !user) {
      navigate("/login");
    }
  }, [isAuthenticating, user, navigate]);

  if (isAuthenticating) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/contact" component={Contact} />
      <Route path="/membership" component={Membership} />
      <Route path="/about" component={About} />
      <Route path="/book" component={Book} />
      <Route path="/join" component={Join} />
      <Route path="/dashboard">
        {() => (
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        )}
      </Route>
      <Route path="/appointments">
        {() => (
          <RequireAuth>
            <Appointments />
          </RequireAuth>
        )}
      </Route>
      <Route path="/appointments/new">
        {() => (
          <RequireAuth>
            <AppointmentNew />
          </RequireAuth>
        )}
      </Route>
      <Route path="/appointments/:id">
        {(params) => (
          <RequireAuth>
            <AppointmentDetail params={params} />
          </RequireAuth>
        )}
      </Route>
      <Route path="/appointments/:id/edit">
        {(params) => (
          <RequireAuth>
            <AppointmentEdit params={params} />
          </RequireAuth>
        )}
      </Route>
      <Route path="/ai">
        {() => (
          <RequireAuth>
            <AIAssistant />
          </RequireAuth>
        )}
      </Route>
      <Route path="/invites">
        {() => (
          <RequireAuth>
            <Invites />
          </RequireAuth>
        )}
      </Route>
      <Route path="/settings">
        {() => (
          <RequireAuth>
            <Settings />
          </RequireAuth>
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <AuthProvider>
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
