"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StarField } from "@/components/ui/StarField";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { usePlayerStore } from "@/store/usePlayerStore";
import { resetProfile } from "@/lib/backend";
import { Grade } from "@/types";

const GRADES: Grade[] = [6, 7, 8, 9, 10];

export default function SettingsPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate, setGrade, signOut } = usePlayerStore();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && !profile) router.replace("/onboarding");
  }, [hasHydrated, profile, router]);

  if (!profile) return null;

  async function handleReset() {
    await resetProfile();
    await signOut();
    router.replace("/");
  }

  return (
    <StarField>
      <div className="min-h-screen pb-12">
        <PageHeader title="Settings" />
        <div className="px-5 space-y-4">
          <Card className="p-5">
            <p className="text-sm font-semibold mb-3">Grade Level</p>
            <div className="grid grid-cols-5 gap-2">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setGrade(g)}
                  className={`rounded-xl py-2.5 font-display font-bold border ${
                    profile.grade === g
                      ? "bg-tt-gold text-tt-ink border-tt-gold"
                      : "bg-tt-indigo border-white/10 hover:border-tt-gold/50"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
            <p className="text-xs text-tt-parchment/40 mt-2">
              Changes lesson difficulty and vocabulary immediately for future chapters.
            </p>
          </Card>

          <Card className="p-5">
            <p className="text-sm font-semibold mb-1">Reset Progress</p>
            <p className="text-xs text-tt-parchment/50 mb-3">
              Permanently erases XP, coins, badges, and chapter progress on this device.
            </p>
            {!confirmReset ? (
              <Button variant="secondary" size="sm" onClick={() => setConfirmReset(true)}>
                Reset My Progress
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={handleReset}>
                  Confirm Reset
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </StarField>
  );
}
