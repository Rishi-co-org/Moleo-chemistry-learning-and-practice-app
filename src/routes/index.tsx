import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Onboarding } from "@/components/onboarding";
import { SkillPath } from "@/components/skill-path";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const onboarded = useProgress((s) => s.onboarded);

  return <AppShell>{onboarded ? <SkillPath /> : <Onboarding />}</AppShell>;
}
