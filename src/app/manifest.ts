import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NOKI SERVICES",
    short_name: "NOKI",
    description: "Taxi, livraison de repas, courses et marketplace à Brazzaville.",
    start_url: "/fr",
    // Deliberately "browser", not "standalone": a standalone display mode
    // makes this site PWA-installable, which triggers Android's own
    // "Install app" mini-prompt on mobile. That prompt only adds a
    // shortcut to this website -- it is not the real Super App -- and
    // visitors were mistaking it for installing the actual NOKI Services
    // app. The real app is distributed as an APK from /telecharger only.
    display: "browser",
    background_color: "#050810",
    theme_color: "#050810",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
