/**
 * The "OK." mark: Oleh Kakhnych's initials. The full name is the accessible label. O and K are
 * separate spans so the header copy can animate: OK-bot, the site's easter egg, stands up out of them.
 */
export function Logo({ label, href = "#top" }: { label?: string; href?: string }) {
  return (
    <a className="logo" href={href} aria-label={label}>
      <span className="logo-ok">
        <span className="logo-o">O</span>
        <span className="logo-k">K</span>
      </span>
      <b>.</b>
    </a>
  );
}
