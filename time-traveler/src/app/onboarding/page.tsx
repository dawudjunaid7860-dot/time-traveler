"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, GraduationCap } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StarField } from "@/components/ui/StarField";
import { Grade } from "@/types";

const GRADES: Grade[] = [6, 7, 8, 9, 10];

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate, signUp, setGrade } = usePlayerStore();
  const [name, setName] = useState("");
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Step is derived, not stored: a profile without a grade (whether just
  // created this session or resumed from storage) always means "grade" step.
  const step: "name" | "grade" = profile && !profile.grade ? "grade" : "name";

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (profile?.grade) {
      router.replace("/home");
    }
  }, [profile, router]);

  async function handleCreateAccount() {
    if (!name.trim()) return;
    setSubmitting(true);
    await signUp(name.trim());
    setSubmitting(false);
  }

  async function handleConfirmGrade() {
    if (!selectedGrade) return;
    setSubmitting(true);
    await setGrade(selectedGrade);
    setSubmitting(false);
    router.replace("/home");
  }

  return (
    <StarField>
      <div className="min-h-screen flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-tt-teal/20 border border-tt-teal/40 mb-4"
            >
              <Rocket className="text-tt-teal" size={32} />
            </motion.div>
            <h1 className="font-display text-3xl font-bold text-tt-parchment">
              Time Traveler
            </h1>
            <p className="text-tt-parchment/60 mt-1">
              Travel through history. Learn through adventure.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === "name" && (
              <motion.div
                key="name"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card className="p-6">
                  <h2 className="font-display text-lg font-semibold mb-1">
                    What&apos;s your Time Traveler name?
                  </h2>
                  <p className="text-sm text-tt-parchment/60 mb-4">
                    This is how you&apos;ll appear on the leaderboard.
                  </p>
                  <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleCreateAccount()}
                    placeholder="e.g. Nova Explorer"
                    className="w-full rounded-xl bg-tt-indigo px-4 py-3 text-tt-parchment placeholder:text-tt-parchment/30 border border-white/10 focus:border-tt-teal outline-none mb-4"
                  />
                  <Button
                    className="w-full"
                    disabled={!name.trim() || submitting}
                    onClick={handleCreateAccount}
                  >
                    Begin the Adventure
                  </Button>
                </Card>
              </motion.div>
            )}

            {step === "grade" && (
              <motion.div
                key="grade"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Card className="p-6">
                  <div className="flex items-center gap-2 mb-1">
                    <GraduationCap className="text-tt-gold" size={20} />
                    <h2 className="font-display text-lg font-semibold">
                      What grade are you in?
                    </h2>
                  </div>
                  <p className="text-sm text-tt-parchment/60 mb-4">
                    This shapes every lesson, quiz, and mini-game for you.
                  </p>
                  <div className="grid grid-cols-5 gap-2 mb-4">
                    {GRADES.map((g) => (
                      <button
                        key={g}
                        onClick={() => setSelectedGrade(g)}
                        className={`rounded-xl py-3 font-display font-bold text-lg transition-colors border ${
                          selectedGrade === g
                            ? "bg-tt-gold text-tt-ink border-tt-gold"
                            : "bg-tt-indigo border-white/10 text-tt-parchment hover:border-tt-gold/50"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                  <Button
                    variant="gold"
                    className="w-full"
                    disabled={!selectedGrade || submitting}
                    onClick={handleConfirmGrade}
                  >
                    Enter the Time Machine
                  </Button>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </StarField>
  );
}
