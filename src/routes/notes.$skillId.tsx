import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { NotesView } from "@/components/notes-view";
import { Mascot } from "@/components/mascot";
import { Button } from "@/components/ui/button";
import { getSkill } from "@/lib/content";

export const Route = createFileRoute("/notes/$skillId")({
  component: NotesPage,
});

function NotesPage() {
  const { skillId } = Route.useParams();
  const found = getSkill(skillId);
  if (!found) {
    return (
      <AppShell>
        <div className="flex flex-col items-center py-16 text-center">
          <Mascot face="think" />
          <h1 className="mt-4 text-2xl font-black">Notes not found</h1>
          <Button asChild className="mt-6 uppercase">
            <Link to="/">Back to path</Link>
          </Button>
        </div>
      </AppShell>
    );
  }
  return (
    <AppShell>
      <Link
        to="/"
        className="mt-4 mb-3 inline-flex items-center gap-1 text-sm font-extrabold text-muted"
      >
        <ArrowLeft className="size-4" /> Path
      </Link>
      <NotesView unit={found.unit} skill={found.skill} />
    </AppShell>
  );
}
