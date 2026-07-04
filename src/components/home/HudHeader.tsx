"use client";

import { Coins, Flame, Sparkles, GraduationCap } from "lucide-react";
import { StatPill } from "@/components/ui/StatPill";
import { PlayerProfile } from "@/types";
import { levelFromXp } from "@/lib/utils";

export function HudHeader({ profile }: { profile: PlayerProfile }) {
  const { level } = levelFromXp(profile.xp);

  return (
    <header className="flex items-center justify-between px-5 py-4">
      <div>
        <p className="font-display font-bold text-lg leading-tight">
          {profile.displayName}
        </p>
        <p className="text-xs text-tt-parchment/50">Level {level} Time Traveler</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap justify-end">
        <StatPill icon={Sparkles} value={profile.xp} colorClass="text-tt-teal" animateKey={profile.xp} />
        <StatPill icon={Coins} value={profile.coins} colorClass="text-tt-gold" animateKey={profile.coins} />
        <StatPill icon={Flame} value={profile.streakDays} colorClass="text-tt-coral" animateKey={profile.streakDays} />
        {profile.grade && (
          <StatPill icon={GraduationCap} value={`G${profile.grade}`} colorClass="text-tt-parchment/70" />
        )}
      </div>
    </header>
  );
}
