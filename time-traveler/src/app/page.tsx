"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { usePlayerStore } from "@/store/usePlayerStore";
import { Button } from "@/components/ui/Button";
import { StarField } from "@/components/ui/StarField";

export default function LandingPage() {
  const router = useRouter();
  const { profile, hasHydrated, hydrate } = usePlayerStore();

  useEffect(() => {
    if (!hasHydrated) hydrate();
  }, [hasHydrated, hydrate]);

  useEffect(() => {
    if (hasHydrated && profile?.grade) {
      router.replace("/home");
    }
  }, [hasHydrated, profile, router]);

  return (
    <StarField>
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className="w-24 h-24 rounded-3xl bg-tt-teal/15 border border-tt-teal/40 flex items-center justify-center mb-6"
        >
          <Rocket className="text-tt-teal" size={48} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-5xl sm:text-6xl font-bold tracking-tight"
        >
          Time Traveler
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-4 text-lg text-tt-parchment/70 max-w-md"
        >
          Travel through history. Learn through adventure. The timeline is
          broken — only you can repair it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Button size="lg" onClick={() => router.push("/onboarding")}>
            Start Your Journey
          </Button>
        </motion.div>
      </div>
    </StarField>
  );
}
