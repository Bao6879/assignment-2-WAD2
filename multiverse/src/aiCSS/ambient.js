export const ambientSx = {
  position: "absolute",
  inset: 0,
  background:
    "radial-gradient(55% 45% at 72% calc(var(--ay) * 1%), hsl(var(--h1) calc(var(--sat) * 1%) 45% / calc(var(--amb) * .30)), transparent 70%), " +
    "radial-gradient(45% 40% at 18% calc((var(--ay) + 22) * 1%), hsl(var(--h2) calc(var(--sat) * 1%) 45% / calc(var(--amb) * .22)), transparent 70%), " +
    "radial-gradient(80% 60% at 50% calc(var(--ay) * 1%), hsl(var(--h1) calc(var(--sat) * 1%) 25% / calc(var(--amb) * .18)), transparent 80%)",
  transition:
    "--h1 1.2s ease, --h2 1.2s ease, --sat 1.2s ease, --amb .9s ease, --ay .9s ease",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};
