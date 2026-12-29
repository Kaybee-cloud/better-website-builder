import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { metadata } from "@/lib/learning";
export const Route = createFileRoute("/resources")({
  head: () =>
    metadata(
      "Resources",
      "Explore trusted starting points for waste education, circular economy thinking and South African waste policy.",
    ),
  component: Resources,
});
function Resources() {
  return (
    <main className="page-width content-page">
      <span className="eyebrow">KEEP EXPLORING</span>
      <h1>A little further reading.</h1>
      <p className="page-intro">
        Starting points for your own research. Check publication dates and local guidance before
        applying what you read.
      </p>
      <div className="resource-grid">
        {[
          {
            title: "UN Environment Programme",
            tag: "GLOBAL PERSPECTIVE",
            text: "Explore environmental research and resources on waste, pollution and resource use.",
            url: "https://www.unep.org/",
          },
          {
            title: "South African environmental guidance",
            tag: "LOCAL CONTEXT",
            text: "Start with the Department of Forestry, Fisheries and the Environment for current policy and waste information.",
            url: "https://www.dffe.gov.za/",
          },
          {
            title: "Ellen MacArthur Foundation",
            tag: "CIRCULAR THINKING",
            text: "Learn about the circular economy and how design can keep products and materials in use.",
            url: "https://www.ellenmacarthurfoundation.org/",
          },
        ].map((r) => (
          <a
            className="resource-card"
            key={r.title}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <BookOpen size={26} />
            <span className="eyebrow">{r.tag}</span>
            <h2>{r.title}</h2>
            <p>{r.text}</p>
            <span className="text-link">
              Visit website <ArrowUpRight size={17} />
            </span>
          </a>
        ))}
      </div>
      <section className="challenge-box">
        <h2>Make this learning experience yours.</h2>
        <p>Write your own assessment questions and export a question file.</p>
        <Link className="button" to="/questions">
          Open the question studio <ArrowUpRight size={17} />
        </Link>
      </section>
    </main>
  );
}
