import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";

interface BreadcrumbsProps {
  /** Trail after "Home"; the last entry is the current page. Each entry is [name, path]. */
  trail: [name: string, path: string][];
}

/** Visible breadcrumb trail plus its matching BreadcrumbList structured data. */
export function Breadcrumbs({ trail }: BreadcrumbsProps) {
  const items: [string, string][] = [["Home", "/"], ...trail];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map(([name, path], index) => {
            const isCurrent = index === items.length - 1;
            return (
              <li key={path} className="flex items-center gap-2">
                {isCurrent ? (
                  <span aria-current="page" className="font-medium text-foreground">
                    {name}
                  </span>
                ) : (
                  <Link href={path} className="underline-offset-4 hover:text-foreground hover:underline">
                    {name}
                  </Link>
                )}
                {!isCurrent && <span aria-hidden="true">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
