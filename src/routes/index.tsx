import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Sunshine — A Little Surprise" },
      {
        name: "description",
        content:
          "A warm, hand-made birthday surprise: floating petals, a secret gift, a letter, memories and a wish to blow out.",
      },
      { property: "og:title", content: "Happy Birthday, Sunshine" },
      {
        property: "og:description",
        content: "Unlock a little birthday surprise made with love.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/index.html"
      title="Happy Birthday, Sunshine"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
      }}
    />
  );
}
