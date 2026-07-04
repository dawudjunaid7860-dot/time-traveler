import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-tt-indigo-light border border-white/10 shadow-lg",
        className
      )}
      {...props}
    />
  );
}

export function ParchmentCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-3xl bg-tt-parchment text-tt-ink border border-tt-parchment-dark shadow-xl font-story",
        className
      )}
      {...props}
    />
  );
}
