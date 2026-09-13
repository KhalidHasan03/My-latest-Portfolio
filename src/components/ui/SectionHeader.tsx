import { cn } from "../../lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p className="eyebrow flex items-center gap-2">
        <span className="inline-block h-px w-8 bg-accent/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="display-2 text-balance mt-4 text-3xl text-ink sm:text-[2.6rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
      ) : null}
    </div>
  );
}
