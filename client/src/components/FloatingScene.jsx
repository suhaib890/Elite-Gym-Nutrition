export default function FloatingScene({ accent = "sky" }) {
  const tones = {
    mint: "bg-mint/25",
    sky: "bg-sky/25",
    coral: "bg-coral/25"
  };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`absolute left-[8%] top-[14%] h-20 w-20 rounded-[2rem] ${tones[accent]} blur-sm animate-drift`} />
      <div className="absolute left-[15%] top-[60%] h-28 w-28 rounded-full border border-white/15 bg-white/5 animate-float" />
      <div className={`absolute right-[12%] top-[18%] h-32 w-32 rounded-full ${tones[accent]} blur-2xl animate-pulse-glow`} />
      <div className="absolute right-[20%] top-[55%] h-24 w-24 rotate-12 rounded-3xl border border-white/15 bg-white/5 animate-drift" />
      <div className="absolute bottom-[10%] left-1/2 h-16 w-40 -translate-x-1/2 rounded-full bg-white/10 blur-2xl" />
    </div>
  );
}
