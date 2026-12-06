import { createFileRoute } from "@tanstack/react-router";

import { Portfolio } from "@/components/portfolio/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dilnaz Beisenova — Information Systems Portfolio" },
      {
        name: "description",
        content:
          "The multilingual academic portfolio of Dilnaz Beisenova, a third-year Information Systems student at KBTU.",
      },
      { property: "og:title", content: "Dilnaz Beisenova — Information Systems Portfolio" },
      {
        property: "og:description",
        content:
          "Explore Dilnaz Beisenova’s education, academic subjects, current semester projects and future plans.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
