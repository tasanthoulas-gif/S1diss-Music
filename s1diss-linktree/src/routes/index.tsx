import { createFileRoute } from "@tanstack/react-router";
import App from "../App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S1diss — Music Producer | Beats, Mixing & Studio Sessions" },
      {
        name: "description",
        content:
          "S1diss: recording sessions €10/h, mixing & mastering €40/track, beat licenses €50. Stream on Spotify and Apple Music.",
      },
      { property: "og:title", content: "S1diss — Music Producer Showroom" },
      {
        property: "og:description",
        content:
          "Dark, hard-hitting production. Recording sessions, mixing & mastering, and beat licenses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <App />;
}
