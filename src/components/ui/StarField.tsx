export function StarField({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-tt-void via-tt-indigo to-tt-indigo-light tt-starfield overflow-hidden">
      <div className="relative z-10">{children}</div>
    </div>
  );
}
