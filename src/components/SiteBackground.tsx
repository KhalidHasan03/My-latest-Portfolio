export default function SiteBackground() {
  return (
    <div className="noise pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div className="tech-grid absolute inset-0" />
      <div className="absolute -top-32 left-1/2 h-[320px] w-[540px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[72px] lg:animate-float lg:-top-40 lg:h-[480px] lg:w-[820px] lg:blur-[120px]" />
      <div className="absolute top-[38%] -left-40 h-[300px] w-[300px] rounded-full bg-blue-600/[0.07] blur-[72px] lg:h-[380px] lg:w-[380px] lg:blur-[110px]" />
      <div className="absolute top-[62%] -right-40 h-[300px] w-[300px] rounded-full bg-teal-400/[0.06] blur-[72px] lg:h-[380px] lg:w-[380px] lg:blur-[110px]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
    </div>
  );
}
