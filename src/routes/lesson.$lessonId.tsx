import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Lightbulb } from "lucide-react";
import { lessons, metadata } from "@/lib/learning";
export const Route = createFileRoute("/lesson/$lessonId")({
  loader: ({ params }) => {
    const lesson = lessons.find((l) => l.id === params.lessonId);
    if (!lesson) throw notFound();
    return lesson;
  },
  head: ({ loaderData }) =>
    metadata(loaderData?.title ?? "Lesson", loaderData?.text.slice(0, 150) ?? "Learn about waste."),
  component: Lesson,
  errorComponent: () => (
    <p className="narrow-page">We couldn’t load this lesson. Please refresh and try again.</p>
  ),
  notFoundComponent: () => (
    <main className="narrow-page">
      <h1>Lesson not found.</h1>
      <Link to="/learn">Browse the lessons</Link>
    </main>
  ),
});
function Lesson() {
  const lesson = Route.useLoaderData();
  const [completed, setCompleted] = useState(false);
  return (
    <main className="narrow-page">
      <Link to="/learn" search={{ level: lesson.level }} className="text-link">
        <ArrowLeft size={16} /> Back to {lesson.level}
      </Link>
      <span className="eyebrow lesson-eyebrow">{lesson.level} / FIELD NOTES</span>
      <h1>{lesson.title}</h1>
      <p className="lesson-text">{lesson.text}</p>
      <section className="challenge-box">
        <Lightbulb size={26} />
        <span className="eyebrow">PUT IT INTO PRACTICE</span>
        <h2>Your small step.</h2>
        <p>{lesson.task}</p>
      </section>
      <button className="button" onClick={() => setCompleted(!completed)}>
        {completed ? (
          <>
            <Check size={18} /> Lesson completed
          </>
        ) : (
          "Mark lesson as complete"
        )}
      </button>
      {completed && (
        <p role="status" className="session-note">
          Nice work! Try the challenge, then explore your next lesson. Completion is recorded for
          this visit only.
        </p>
      )}
    </main>
  );
}
