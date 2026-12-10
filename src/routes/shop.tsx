import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/lib/store";

export const Route = createFileRoute("/shop")({ component: ShopPage });

function ShopPage() {
  const gems = useProgress((s) => s.gems);
  const buy = useProgress((s) => s.buy);
  const hearts = useProgress((s) => s.hearts);
  const freeze = useProgress((s) => s.freeze);
  const cram = useProgress((s) => s.cramMode);

  return (
    <AppShell>
      <div className="pt-6">
        <Link to="/" className="text-sm font-extrabold text-muted">
          ← Back
        </Link>
        <h1 className="mt-2 text-3xl font-black">Shop</h1>
        <p className="font-bold text-sky">{gems} gems</p>

        <ul className="mt-6 space-y-3">
          <Item
            title="Heart refill"
            hint={`Back to 5. You have ${hearts}.`}
            cost={10}
            disabled={gems < 10}
            onBuy={() => buy("hearts", 10)}
          />
          <Item
            title="Streak freeze"
            hint={freeze ? "Already armed." : "Miss a day, keep the streak."}
            cost={30}
            disabled={gems < 30 || freeze}
            onBuy={() => buy("freeze", 30)}
          />
          <Item
            title="Cram boost"
            hint={cram ? "Already on from Profile." : "Unlimited hearts for the grind."}
            cost={0}
            disabled={cram}
            onBuy={() => buy("double", 0)}
          />
        </ul>
      </div>
    </AppShell>
  );
}

function Item({
  title,
  hint,
  cost,
  disabled,
  onBuy,
}: {
  title: string;
  hint: string;
  cost: number;
  disabled: boolean;
  onBuy: () => void;
}) {
  return (
    <li className="flex items-center gap-3 rounded-[20px] border-2 border-line p-4">
      <div className="min-w-0 flex-1">
        <p className="font-black">{title}</p>
        <p className="text-sm font-bold text-muted">{hint}</p>
      </div>
      <Button size="pill" disabled={disabled} onClick={onBuy} className="uppercase">
        {cost === 0 ? "Free" : `${cost} gems`}
      </Button>
    </li>
  );
}
