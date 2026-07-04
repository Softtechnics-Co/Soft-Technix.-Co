"use client";

import Script from "next/script";

// Sign up free at https://www.tawk.to, create a property, and replace the
// two IDs below (Property ID / Widget ID) from Admin > Chat Widget > Widget Code.
const TAWK_PROPERTY_ID = "REPLACE_WITH_PROPERTY_ID";
const TAWK_WIDGET_ID = "default";

export default function LiveChat() {
  if (TAWK_PROPERTY_ID === "REPLACE_WITH_PROPERTY_ID") return null;

  return (
    <Script id="tawk-to" strategy="lazyOnload">
      {`
        var Tawk_API = Tawk_API || {};
        var Tawk_LoadStart = new Date();
        (function () {
          var s1 = document.createElement("script");
          s1.async = true;
          s1.src = "https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}";
          s1.charset = "UTF-8";
          s1.setAttribute("crossorigin", "*");
          document.body.appendChild(s1);
        })();
      `}
    </Script>
  );
}
