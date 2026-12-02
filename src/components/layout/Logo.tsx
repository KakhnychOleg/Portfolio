export function Logo({ label, href = "#top" }: { label?: string; href?: string }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      OK<b>.</b>
      <span>Studio</span>
    </a>
  );
}
