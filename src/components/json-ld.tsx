interface JsonLdProps {
  data: object;
}

/**
 * Renders schema.org structured data. The data is our own static config, but
 * "<" is still escaped so no value can ever close the script tag early.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
