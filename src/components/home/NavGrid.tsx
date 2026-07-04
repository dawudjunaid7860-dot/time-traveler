"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Map,
  Calendar,
  Trophy,
  BarChart3,
  Backpack,
  User,
  Settings,
  Users,
  LucideIcon,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  accent: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/timeline", label: "Timeline", icon: Map, accent: "text-tt-teal" },
  { href: "/daily-challenge", label: "Daily Challenge", icon: Calendar, accent: "text-tt-gold" },
  { href: "/achievements", label: "Achievements", icon: Trophy, accent: "text-tt-gold" },
  { href: "/leaderboard", label: "Leaderboard", icon: BarChart3, accent: "text-tt-coral" },
  { href: "/backpack", label: "Backpack", icon: Backpack, accent: "text-tt-teal" },
  { href: "/parents", label: "Parents", icon: Users, accent: "text-tt-parchment/70" },
  { href: "/profile", label: "Profile", icon: User, accent: "text-tt-parchment/70" },
  { href: "/settings", label: "Settings", icon: Settings, accent: "text-tt-parchment/70" },
];

export function NavGrid() {
  return (
    <div className="grid grid-cols-4 gap-3 px-5">
      {NAV_ITEMS.map((item, i) => (
        <motion.div
          key={item.href}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
        >
          <Link
            href={item.href}
            className="flex flex-col items-center gap-1.5 rounded-2xl bg-tt-indigo-light border border-white/10 py-3 hover:border-tt-teal/40 hover:bg-tt-indigo-lighter transition-colors"
          >
            <item.icon size={20} className={item.accent} />
            <span className="text-[11px] text-tt-parchment/80 text-center leading-tight px-1">
              {item.label}
            </span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
