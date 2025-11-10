import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/hooks/useAuth";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const profileSchema = z.object({
  fullName: z.string().min(2, "Required"),
  timezone: z.string().min(1, "Required"),
  emailNotifications: z.boolean(),
  inAppNotifications: z.boolean(),
  reminderTime: z.string().min(1, "Required"),
  aiEnabled: z.boolean(),
  aiSuggestTimes: z.boolean(),
  aiNaturalLanguage: z.boolean(),
});

export default function Settings() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: user
      ? {
          fullName: user.fullName ?? "",
          timezone: user.timezone,
          emailNotifications: user.notificationPreferences.email,
          inAppNotifications: user.notificationPreferences.inApp,
          reminderTime: user.notificationPreferences.reminderTime,
          aiEnabled: user.aiPreferences.enabled,
          aiSuggestTimes: user.aiPreferences.suggestTimes,
          aiNaturalLanguage: user.aiPreferences.naturalLanguage,
        }
      : undefined,
  });

  const onSubmit = async (values: z.infer<typeof profileSchema>) => {
    try {
      await updateProfile({
        fullName: values.fullName,
        timezone: values.timezone,
        notificationPreferences: {
          email: values.emailNotifications,
          inApp: values.inAppNotifications,
          reminderTime: values.reminderTime,
        },
        aiPreferences: {
          enabled: values.aiEnabled,
          suggestTimes: values.aiSuggestTimes,
          naturalLanguage: values.aiNaturalLanguage,
        },
      });
      toast({
        title: "Preferences saved",
        description: "Your workspace feels more you already.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to update profile",
        description:
          error instanceof Error ? error.message : "Please try again later.",
      });
    }
  };

  if (!user) {
    return (
      <AppShell>
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          Loading preferences…
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground">
            Settings
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">
            Tune your experience
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Update personal info, notification styles, and how Booking collaborates with you.
          </p>
        </div>

        <Tabs
          defaultValue="profile"
          className="rounded-3xl border border-border/60 bg-card/80 p-6"
        >
          <TabsList className="grid w-full grid-cols-4 rounded-full bg-secondary/60 p-1">
            <TabsTrigger value="profile" className="rounded-full text-sm">
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-full text-sm">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="ai" className="rounded-full text-sm">
              AI Preferences
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-full text-sm">
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="grid gap-6 sm:grid-cols-2"
              >
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your name"
                          className="rounded-2xl border-border/50 bg-secondary/60"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="timezone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Timezone</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="America/Sao_Paulo"
                          className="rounded-2xl border-border/50 bg-secondary/60"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="sm:col-span-2 flex items-center justify-end">
                  <Button
                    type="submit"
                    className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Save profile
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6 space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="emailNotifications"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3">
                      <div>
                        <FormLabel>Email alerts</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Receive confirmations and reminders in your inbox.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="inAppNotifications"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3">
                      <div>
                        <FormLabel>In-app pings</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Surface updates in the dashboard activity feed.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="reminderTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Default reminder</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="30m"
                          className="rounded-2xl border-border/50 bg-secondary/60"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Save notifications
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="ai" className="mt-6 space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="aiEnabled"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3">
                      <div>
                        <FormLabel>Gemini assistant</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Allow natural language parsing and contextual reminders.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="aiSuggestTimes"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3">
                      <div>
                        <FormLabel>Smart suggestions</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Let Gemini propose time slots based on your rhythm.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="aiNaturalLanguage"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-2xl border border-border/50 bg-secondary/60 px-4 py-3">
                      <div>
                        <FormLabel>Natural language</FormLabel>
                        <p className="text-xs text-muted-foreground">
                          Convert commands like “coffee with Ana today at 16h”.
                        </p>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Save AI preferences
                  </Button>
                </div>
              </form>
            </Form>
          </TabsContent>

          <TabsContent value="security" className="mt-6 space-y-4 text-sm text-muted-foreground">
            <p className="rounded-2xl border border-border/50 bg-secondary/60 p-4">
              Password resets and multi-factor authentication are handled by Supabase Auth. Use the
              “Forgot password” link on the sign-in screen to refresh your credentials.
            </p>
            <p className="rounded-2xl border border-border/50 bg-secondary/60 p-4">
              For advanced audit controls, connect Booking to your organisation’s identity provider.
              (Coming soon.)
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}

