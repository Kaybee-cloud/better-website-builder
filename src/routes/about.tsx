import { createFileRoute, Link } from "@tanstack/react-router";
import { metadata } from "@/lib/learning";
export const Route = createFileRoute("/about")({
  head: () =>
    metadata(
      "About",
      "WasteWise is a student-focused learning project about waste, everyday choices and systemic change.",
    ),
  component: About,
});
function About() {
  return (
    <main className="narrow-page">
      <span className="eyebrow">A MORE MINDFUL TOMORROW</span>
      <h1>
        Less waste.
        <br />
        More possibility.
      </h1>
      <p className="lesson-text">
        WasteWise is a learning space for university students who want to understand waste and make
        a difference. We connect everyday decisions with the systems that shape them, bringing South
        African context into a global conversation.
      </p>
      <h2>Not everyone starts in the same place.</h2>
      <p className="page-intro">
        Our short knowledge check recommends one of three paths: Foundations, Systems or Advanced.
        Every path is open to everyone, and each lesson ends with a practical challenge.
      </p>
      <h2>Learning that grows with you.</h2>
      <p className="page-intro">
        This is a starting point for a growing educational project, not a formal qualification or
        accredited assessment. Questions and lessons can develop as the project grows.
      </p>
      <Link className="button" to="/assessment">
        Find my starting point
      </Link>
    </main>
  );
}
