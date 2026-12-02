import { serializeJsonLd } from "@/lib/json-ld";

/** One <script type="application/ld+json"> per schema object, rendered on the server. */
export function JsonLd({ data }: { data: unknown[] }) {
  return data.map((d, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(d) }}
    />
  ));
}
