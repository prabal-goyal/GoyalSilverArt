import Script from "next/script";

import { AnalyticsEvents } from "@/components/analytics-events";
import { siteConfig } from "@/lib/site-config";

/**
 * Google Tag Manager, production builds only, so local development doesn't
 * pollute the analytics. GA4 and any other tags are configured inside GTM
 * itself, not here.
 */
export function GoogleTagManager() {
  if (process.env.NODE_ENV !== "production") return null;
  const id = siteConfig.gtmId;

  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${id}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <AnalyticsEvents />
    </>
  );
}
