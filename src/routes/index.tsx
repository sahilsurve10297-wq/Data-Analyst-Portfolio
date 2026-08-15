import { createFileRoute } from "@tanstack/react-router";

// The actual portfolio is a 100% static HTML/CSS/JS site living in
// public/portfolio (index.html, css/, js/, images/, resume/, projects/).
// This route only embeds it so the Lovable preview shows the site.
// Download public/portfolio and open index.html directly — no build needed.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahil Surve | Aspiring Data Analyst | Python, SQL & Power BI" },
      {
        name: "description",
        content:
          "Sahil Surve is a B.Tech AI & ML student and aspiring Data Analyst with hands-on experience in Python, SQL, PostgreSQL, Excel, Power BI and real-world data analytics projects.",
      },
      { property: "og:title", content: "Sahil Surve | Aspiring Data Analyst" },
      {
        property: "og:description",
        content:
          "B.Tech AI & ML student and aspiring Data Analyst — Python, SQL, PostgreSQL, Excel and Power BI projects.",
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
      src="/portfolio/index.html"
      title="Sahil Surve — Data Analyst Portfolio"
      style={{ width: "100%", height: "100vh", border: "none", display: "block" }}
    />
  );
}
