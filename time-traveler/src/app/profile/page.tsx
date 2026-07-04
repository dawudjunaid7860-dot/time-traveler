"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import * as Icons from "lucide-react";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { usePlayerStore } from "@/store/usePlayerStore";
import { levelFromXp } from "@/lib/utils";
import { CHAPTER_CONTENT } from "@/data/chapters";

export default function ProfilePage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  const { level, xpIntoLevel, xpForLevel } = levelFromXp(profile.xp);
  const pct = Math.round((xpIntoLevel / xpForLevel) * 100);
  const badges = Object.values(CHAPTER_CONTENT)
    .map((c) => c.badge)
    .filter((b) => profile.badges.includes(b.id));

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Profile" subtitle={`Grade ${profile.grade ?? "—"} Time Traveler`} />

        <div className="px-5 space-y-4">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="font-display font-bold text-lg">{profile.displayName}</p>
              <span className="font-mono text-sm text-tt-teal">Level {level}</span>
            </div>
            <div className="h-2 rounded-full bg-tt-indigo overflow-hidden">
              <div
                className="h-full bg-tt-teal rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-xs text-tt-parchment/40 mt-1">
              {xpIntoLevel} / {xpForLevel} XP to next level
            </p>
          </Card>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total XP", value: profile.xp },
              { label: "Coins", value: profile.coins },
              { label: "Streak", value: `${profile.streakDays}d` },
            ].map((s) => (
              <Card key={s.label} className="p-4 text-center">
                <p className="font-mono font-bold text-xl">{s.value}</p>
                <p className="text-[11px] text-tt-parchment/50">{s.label}</p>
              </Card>
            ))}
          </div>

          <div>
            <h2 className="text-xs font-mono tracking-widest text-tt-parchment/40 uppercase mb-2 px-1">
              Badges Earned
            </h2>
            {badges.length === 0 ? (
              <p className="text-sm text-tt-parchment/40 px-1">
                No badges yet — complete a chapter to earn your first one.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {badges.map((b) => {
                  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[b.icon] ?? Icons.Award;
                  return (
                    <Card key={b.id} className="p-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-tt-gold/20 flex items-center justify-center shrink-0">
                        <Icon size={20} className="text-tt-gold" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{b.name}</p>
                        <p className="text-[11px] text-tt-parchment/50">{b.description}</p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </StarField>
  );
}
