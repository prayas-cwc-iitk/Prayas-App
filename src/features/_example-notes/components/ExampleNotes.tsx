"use client";
import { useState, type FormEvent } from "react";
import type { ExampleNote } from "@prisma/client";
import { NotebookPen } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { ErrorState } from "@/components/shared/ErrorState";
import { ResponsiveDataView } from "@/components/shared/ResponsiveDataView";
import { noteInput } from "../schemas";

type Note = Pick<ExampleNote, "id" | "title" | "content" | "createdByRole"> & {
  createdAt: string;
};
async function requestNotes<T>(options?: RequestInit): Promise<T> {
  const response = await fetch("/api/example-notes", options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error.message);
  return body.data;
}

export function ExampleNotes({ canWrite }: { canWrite: boolean }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  async function load() {
    setLoading(true);
    setError("");
    try {
      setNotes(await requestNotes<Note[]>());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load notes.");
    } finally {
      setLoading(false);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = noteInput.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      toast.error("Enter a title and content.");
      return;
    }
    setSaving(true);
    try {
      const note = await requestNotes<Note>({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      setNotes((previous) => [note, ...previous].slice(0, 50));
      form.reset();
      toast.success("Note added.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to save note.");
    } finally {
      setSaving(false);
    }
  }
  return (
    <section className="mt-6 space-y-4">
      <Button
        variant="outline"
        aria-expanded={open}
        disabled={loading || saving}
        onClick={() => {
          if (!open) void load();
          setOpen(!open);
        }}
      >
        <NotebookPen />
        Example notes
      </Button>
      {open &&
        (loading ? (
          <Skeleton className="h-32" role="status" aria-label="Loading notes" />
        ) : error ? (
          <ErrorState message={error} retry={load} />
        ) : (
          <>
            {canWrite ? (
              <form
                onSubmit={submit}
                className="grid gap-3 rounded-xl border bg-card p-4"
              >
                <label className="grid gap-1 text-sm font-medium">
                  Title
                  <Input name="title" required maxLength={100} />
                </label>
                <label className="grid gap-1 text-sm font-medium">
                  Content
                  <textarea
                    className="rounded-md border bg-background p-3 text-base"
                    name="content"
                    required
                    maxLength={1000}
                  />
                </label>
                <Button disabled={saving} className="justify-self-start">
                  {saving ? "Saving…" : "Add note"}
                </Button>
              </form>
            ) : (
              <p className="text-sm text-muted-foreground">
                Volunteers have read-only access.
              </p>
            )}
            {notes.length ? (
              <ResponsiveDataView
                rows={notes}
                columns={[
                  {
                    label: "Title",
                    render: (note) => <strong>{note.title}</strong>,
                  },
                  {
                    label: "Content",
                    render: (note) => (
                      <span className="whitespace-pre-wrap">
                        {note.content}
                      </span>
                    ),
                  },
                  {
                    label: "Author role",
                    render: (note) => note.createdByRole,
                  },
                  {
                    label: "Created",
                    render: (note) => (
                      <time className="tabular-nums" dateTime={note.createdAt}>
                        {new Date(note.createdAt).toLocaleDateString()}
                      </time>
                    ),
                  },
                ]}
              />
            ) : (
              <EmptyState
                icon={NotebookPen}
                title="No notes yet"
                description="Secretaries and managers can add the first note."
              />
            )}
          </>
        ))}
    </section>
  );
}
