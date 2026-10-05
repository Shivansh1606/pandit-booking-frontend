//frontend/src/components/Seo.jsx
/* eslint-disable react/prop-types */
import { useEffect } from "react";

export default function Seo({ title, description, structuredData, noIndex = false }) {
  useEffect(() => {
    document.title = title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    const robotsTag = document.querySelector('meta[name="robots"]');
    const previousRobotsContent = robotsTag?.getAttribute("content");
    if (descriptionTag) {
      descriptionTag.setAttribute("content", description);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    const ogDescriptionTag = document.querySelector(
      'meta[property="og:description"]'
    );
    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]');
    const twitterDescriptionTag = document.querySelector(
      'meta[name="twitter:description"]'
    );

    ogTitleTag?.setAttribute("content", title);
    ogDescriptionTag?.setAttribute("content", description);
    twitterTitleTag?.setAttribute("content", title);
    twitterDescriptionTag?.setAttribute("content", description);
    robotsTag?.setAttribute(
      "content",
      noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large"
    );

    const schemaId = "page-structured-data";
    document.getElementById(schemaId)?.remove();

    if (structuredData) {
      const script = document.createElement("script");
      script.id = schemaId;
      script.type = "application/ld+json";
      script.text = JSON.stringify({
        ...structuredData,
        "@graph": structuredData["@graph"]?.map((item) => {
          if (item["@type"] === "WebSite") {
            return { ...item, url: window.location.origin };
          }

          if (item["@type"] === "AboutPage") {
            return { ...item, url: window.location.href };
          }

          return item;
        }),
      });
      document.head.appendChild(script);
    }

    return () => {
      document.getElementById(schemaId)?.remove();
      if (previousRobotsContent) {
        robotsTag?.setAttribute("content", previousRobotsContent);
      }
    };
  }, [description, noIndex, structuredData, title]);

  return null;
}
