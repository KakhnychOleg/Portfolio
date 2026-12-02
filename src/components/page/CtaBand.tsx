import { BookLink } from "@/components/ui/BookingDialog";
import { Arrow } from "@/components/ui/Icons";

/** A short red band between sections that sends the visitor to the form or the booking popup. */
export function CtaBand({
  title,
  button,
  book,
}: {
  title: string;
  button: string;
  book?: { url: string; label: string };
}) {
  return (
    <section className="wrap" aria-label={title}>
      <div className="cta-band">
        <b>{title}</b>
        <div className="cta-band-actions">
          {book && (
            <BookLink url={book.url} className="btn btn-dark">
              {book.label} <Arrow />
            </BookLink>
          )}
          <a className="btn btn-light" href="#contact">
            {button} <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
