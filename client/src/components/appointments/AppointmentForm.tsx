import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { cn } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(2, "Required"),
  description: z.string().optional(),
  date: z.string().min(1, "Pick a date"),
  startTime: z.string().min(1, "Required"),
  endTime: z.string().min(1, "Required"),
  location: z.string().optional(),
  type: z.enum(["meeting", "call", "personal", "event", "other"]),
  invites: z.array(z.string().email("Invalid email")),
  color: z.string().optional(),
});

export type AppointmentFormValues = z.infer<typeof schema>;

type Props = {
  defaultValues?: Partial<AppointmentFormValues>;
  onSubmit: (values: AppointmentFormValues) => Promise<void> | void;
  submitting?: boolean;
  submitLabel?: string;
};

const COLORS = ["#F8D12F", "#F97316", "#22D3EE", "#E11D48", "#8B5CF6"];

export function AppointmentForm({
  defaultValues,
  onSubmit,
  submitting,
  submitLabel = "Save appointment",
}: Props) {
  const form = useForm<AppointmentFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      date: "",
      startTime: "09:00",
      endTime: "10:00",
      location: "",
      type: "meeting",
      invites: [],
      color: COLORS[0],
      ...defaultValues,
    },
  });

  const [inviteInput, setInviteInput] = useState("");

  const handleAddInvite = () => {
    if (!inviteInput) return;
    const result = z.string().email().safeParse(inviteInput.trim());
    if (!result.success) {
      form.setError("invites", { message: "Invalid email" });
      return;
    }

    const invites = form.getValues("invites");
    if (invites.includes(result.data)) {
      setInviteInput("");
      return;
    }

    form.setValue("invites", [...invites, result.data]);
    setInviteInput("");
  };

  const handleRemoveInvite = (email: string) => {
    const invites = form.getValues("invites");
    form.setValue(
      "invites",
      invites.filter((invite) => invite !== email)
    );
  };

  return (
    <Form {...form}>
      <form
        className="space-y-6"
        onSubmit={form.handleSubmit(async (values) => {
          await onSubmit(values);
        })}
      >
        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Design critique with Aurora"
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
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="rounded-2xl border-border/50 bg-secondary/60 text-left">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-2xl border-border/60 bg-card text-foreground">
                    <SelectItem value="meeting">Meeting</SelectItem>
                    <SelectItem value="call">Call</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="event">Event</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Outline talking points, goals, or context."
                  className="h-32 rounded-2xl border-border/50 bg-secondary/60"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date</FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    className="rounded-2xl border-border/50 bg-secondary/60"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="startTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start</FormLabel>
                  <FormControl>
                    <Input
                      type="time"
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
              name="endTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End</FormLabel>
                  <FormControl>
                    <Input
                      type="time"
                      className="rounded-2xl border-border/50 bg-secondary/60"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input
                  placeholder="Studio 2A or Zoom link"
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
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Accent</FormLabel>
              <div className="flex flex-wrap gap-3">
                {COLORS.map((color) => (
                  <button
                    type="button"
                    key={color}
                    onClick={() => field.onChange(color)}
                    className={cn(
                      "h-10 w-10 rounded-full border-2 transition",
                      field.value === color
                        ? "border-primary shadow-lg"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="invites"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Invites</FormLabel>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-1 gap-2">
                  <Input
                    value={inviteInput}
                    onChange={(event) => setInviteInput(event.target.value)}
                    placeholder="Invite via email"
                    className="rounded-2xl border-border/50 bg-secondary/60"
                  />
                  <Button
                    type="button"
                    onClick={handleAddInvite}
                    variant="outline"
                    className="rounded-full"
                  >
                    Add
                  </Button>
                </div>
                <div className="flex w-full flex-wrap gap-2">
                  {field.value.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                      No invites—keep this session private.
                    </p>
                  )}
                  {field.value.map((email) => (
                    <Badge
                      key={email}
                      variant="secondary"
                      className="rounded-full bg-secondary/80 text-xs text-foreground"
                    >
                      {email}
                      <button
                        type="button"
                        className="ml-2 text-xs text-primary"
                        onClick={() => handleRemoveInvite(email)}
                      >
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {submitting ? "Saving..." : submitLabel}
        </Button>
      </form>
    </Form>
  );
}

