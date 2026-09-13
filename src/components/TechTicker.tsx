const ITEMS = [
  "Laravel",
  "PHP",
  "REST APIs",
  "MySQL",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Sanctum",
  "Eloquent",
  "Filament",
  "Livewire",
  "TanStack Query",
];

export default function TechTicker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className="relative overflow-hidden border-y border-line/60 bg-abyss/60 py-4"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max items-center gap-8 pr-8">
        {row.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-8 font-mono text-[13px] tracking-[0.18em] whitespace-nowrap text-faint uppercase"
          >
            {t}
            <span className="text-accent/60">✦</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-void to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-void to-transparent" />
    </div>
  );
}
