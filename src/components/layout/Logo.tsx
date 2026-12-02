/** The "OK." mark (Oleh Kakhnych's initials) with the full name beside it. */
export function Logo({ label, href = "#top" }: { label?: string; href?: string }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      OK<b>.</b>
      <span>Oleh Kakhnych</span>
    </a>
  );
}
