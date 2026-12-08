import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shree Ganga Helping Hands Foundation",
    short_name: "SGHHF",
    description:
      "Shree Ganga Helping Hands Foundation — A community-led Indian social-impact foundation.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F0",
    theme_color: "#B96F35",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
