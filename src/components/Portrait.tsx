export default function Portrait({
  className,
  eager = false,
}: {
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src="/logo.webp"
      alt="Portrait of Khalid Hasan Shafi"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
