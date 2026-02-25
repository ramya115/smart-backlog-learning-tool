import { createClient } from "@/utils/supabase/server";
import { mockSubjects } from "@/lib/mockData";
import { redirect } from "next/navigation";
import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/");
  }

  // Parse 9-digit register number from email (e.g. 128009111@sastra.ac.in)
  const registerNumber = user.email?.split("@")[0] ?? "Student";

  return (
    <main className="mx-auto min-h-[calc(100vh-3.5rem)] w-full max-w-5xl px-4 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-medium text-muted-foreground">
          Logged in as {user.email}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
          Welcome, {registerNumber}
        </h1>
        <p className="mt-2 text-muted-foreground">
          You have{" "}
          <span className="font-semibold text-foreground">
            {mockSubjects.length} arrear{mockSubjects.length !== 1 ? "s" : ""}
          </span>{" "}
          pending. Select a subject to get started.
        </p>
      </div>

      {/* Subject Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockSubjects.map((subject) => (
          <Link
            key={subject.id}
            href={`/subject/${subject.id}`}
            className="group flex flex-col justify-between rounded-xl border border-border bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md dark:bg-card"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                Sem {subject.semester}
              </span>
            </div>

            {/* Subject info */}
            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {subject.courseCode}
              </p>
              <h2 className="mt-1 text-base font-semibold leading-snug text-foreground">
                {subject.name}
              </h2>
            </div>

            {/* Footer */}
            <div className="mt-5 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              View Details
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
