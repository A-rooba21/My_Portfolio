import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import portfolioDocument from "../portfolio/index.html?raw";
import navigationUrl from "../portfolio/script.js?url";

// Keep the preview and the downloadable document identical.
const portfolioMarkup = portfolioDocument.split("<body>")[1]?.split('<script src="script.js"></script>')[0] ?? "";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arooba Gul — Cyber Security Student" },
      { name: "description", content: "Meet Arooba Gul, a first-semester BS Cyber Security student building foundations in Linux, networking, programming, and digital forensics." },
      { property: "og:title", content: "Arooba Gul — Cyber Security Student" },
      { property: "og:description", content: "A first-semester student's interests, education, and learning journey." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = navigationUrl;
    document.body.appendChild(script);
    return () => {
      document.dispatchEvent(new Event("portfolio:cleanup"));
      script.remove();
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: portfolioMarkup }} />;
}
