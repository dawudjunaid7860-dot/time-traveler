"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Trophy } from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { usePlayerStore } from "@/store/usePlayerStore";
import { cn } from "@/lib/utils";

// NOTE: real cross-player leaderboards require a live backend (Firestore query
// across all users' XP). Until USE_FIREBASE is turned on, this ranks the
// player against fixed reference bots so the UI/mechanic is fully wired and
// swaps to real data with zero UI changes once Firestore is live.
const REFERENCE_PLAYERS = [
  { name: "Nova Explorer", xp: 640 },
  { name: "Chrono Kid", xp: 410 },
  { name: "History Hawk", xp: 275 },
  { name: "Pixel Pioneer", xp: 90 },
];

export default function LeaderboardPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  const ranked = useMemo(() => {
    if (!profile) return [];
    const all = [...REFERENCE_PLAYERS, { name: profile.displayName, xp: profile.xp, isYou: true }];
    return all.sort((a, b) => b.xp - a.xp);
  }, [profile]);

  if (!profile) return null;

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Leaderboard" subtitle="Ranked by total XP" />
        <div className="px-5">
          <Card className="p-3 mb-4 flex items-start gap-2 bg-tt-indigo-lighter/60">
            <Trophy size={16} className="text-tt-gold shrink-0 mt-0.5" />
            <p className="text-xs text-tt-parchment/60">
              Showing reference players — live rankings across real accounts activate once Firestore is connected.
            </p>
          </Card>
          <div className="space-y-2">
            {ranked.map((p, i) => (
              <Card
                key={p.name}
                className={cn(
                  "p-4 flex items-center gap-4",
                  "isYou" in p && p.isYou && "border-tt-teal/50 bg-tt-teal/5"
                )}
              >
                <span
                  className={cn(
                    "font-mono font-bold w-6 text-center",
                    i === 0 ? "text-tt-gold" : i === 1 ? "text-tt-parchment/70" : i === 2 ? "text-tt-coral" : "text-tt-parchment/30"
                  )}
                >
                  {i + 1}
                </span>
                <p className="flex-1 text-sm font-medium">
                  {p.name} {"isYou" in p && p.isYou && <span className="text-tt-teal text-xs">(You)</span>}
                </p>
                <span className="font-mono text-sm text-tt-gold">{p.xp} XP</span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </StarField>
  );
}
