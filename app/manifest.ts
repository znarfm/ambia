import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ambia",
    short_name: "Ambia",
    description: "Procedural noise generator",
    icons: [
      {
        src: "/icon-192",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    theme_color: "#0e0e0e",
    background_color: "#0e0e0e",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
  };
}
