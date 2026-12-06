import Script from "next/script";
import { business } from "@/data/business";
import { isProduction } from "@/lib/site";

/**
 * Google Ads tag and Meta Pixel preserved from the previous site, plus the
 * previous site's document-level click listener that reports every tel: link
 * tap as the call conversion (Google Ads, value 1 USD) and the Meta Contact
 * event. Loaded only on the production deployment so previews and local work
 * never pollute conversion data. GA4 was a placeholder on the old site and is
 * not configured; add NEXT_PUBLIC_GA_ID when the company has one.
 */
export function Tracking() {
  if (!isProduction) return null;
  const { googleAdsId, metaPixelId, conversionLabels } = business.tracking;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} strategy="afterInteractive" />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${googleAdsId}');
${gaId ? `gtag('config', '${gaId}');` : ""}`}
      </Script>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`}
      </Script>
      <Script id="call-tracking" strategy="afterInteractive">
        {`document.addEventListener('click',function(e){var t=e.target;var a=t&&t.closest?t.closest('a[href^="tel:"]'):null;if(!a)return;try{if(window.gtag)window.gtag('event','conversion',{send_to:'${googleAdsId}/${conversionLabels.call}',value:1,currency:'USD'});if(window.fbq)window.fbq('track','Contact');}catch(err){}},true);`}
      </Script>
    </>
  );
}
