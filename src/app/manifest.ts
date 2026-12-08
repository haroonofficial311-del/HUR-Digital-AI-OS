import type { MetadataRoute } from "next";

// Icons are added in Stage 12 (PWA and Android), which is when the app becomes installable.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HUR Digital Scripter",
    short_name: "HUR",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
  };
}
