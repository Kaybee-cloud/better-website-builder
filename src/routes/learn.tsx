import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Sprout } from "lucide-react";
import { lessons, metadata, paths } from "@/lib/learning";
export const Route = createFileRoute("/learn")({
  validateSearch: (search: Record<string, unknown>): { level?: string } =>
    typeof search["level"] === "string" ? { level: search["level"] } : {},
  head: () =>
    metadata(
      "Learning paths",
      "Explore practical waste education lessons in Foundations, Systems and Advanced learning paths.",
    ),
  component: Learn,
});
function Learn() {
  const { level } = Route.useSearch();
  const selected = paths.find((p) => p.level === level);
  return (
    <main className="page-width content-page">
      <span className="eyebrow">GROW YOUR UNDERSTANDING</span>
      <h1>
        {selected ? `${selected.level}. Your next step.` : "Learning for a less wasteful world."}
      </h1>
      <p className="page-intro">
        Small lessons. Fresh perspectives. Ideas you can put into practice.
      </p>
      <div className="filter-tabs">
        <Link to="/learn" search={{}} className={!selected ? "active" : ""}>
          All paths
        </Link>
        {paths.map((p) => (
          <Link
            to="/learn"
            search={{ level: p.level }}
            key={p.level}
            className={selected?.level === p.level ? "active" : ""}
          >
            {p.level}
          </Link>
        ))}
      </div>
      <div className="lesson-grid">
        {lessons
          .filter((l) => !selected || l.level === selected.level)
          .map((l, i) => (
            <Link
              to="/lesson/$lessonId"
              params={{ lessonId: l.id }}
              className="lesson-card"
              key={l.id}
            >
              <div className={`lesson-art ${l.level.toLowerCase()}`}>
                <Sprout size={56} />
                <span>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="lesson-card-body">
                <span className="level-label">{l.level}</span>
                <h2>{l.title}</h2>
                <p>{l.text.slice(0, 110)}…</p>
                <div className="card-bottom">
                  <span>
                    <BookOpen size={14} /> Lesson & practical challenge
                  </span>
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </Link>
          ))}
      </div>
    </main>
  );
}
