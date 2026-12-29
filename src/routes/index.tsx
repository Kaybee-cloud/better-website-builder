import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock3,
  Earth,
  Leaf,
  Recycle,
  Sprout,
} from "lucide-react";
import { metadata, paths } from "@/lib/learning";
import forest from "@/assets/forest.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "Small steps. Less waste.",
      "Learn about waste, discover your knowledge level, and turn everyday choices into meaningful change.",
    ),
  component: Home,
});
function Home() {
  return (
    <main>
      <section className="hero page-width">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="tiny-dot" /> A LITTLE KNOWLEDGE. A LASTING DIFFERENCE.
          </span>
          <h1>
            Rethink waste.
            <br />
            Reimagine <span className="serif-word">our future.</span>
          </h1>
          <p>
            Understanding waste is the first step to changing it.
            <br className="desktop-break" /> Discover your level, learn at your pace, and turn
            <br className="desktop-break" /> everyday choices into meaningful impact.
          </p>
          <div className="hero-actions">
            <Link to="/assessment" className="button">
              Find my learning path <ArrowUpRight size={18} />
            </Link>
            <Link to="/learn" className="text-link">
              Explore the lessons <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-note">
            <Clock3 size={14} /> 5-minute level check <span>·</span> Free to learn <span>·</span>{" "}
            Made for students
          </div>
        </div>
        <div className="hero-image">
          <img
            src={forest.url}
            alt="A lush green forest with mist rising above the trees"
            fetchPriority="high"
          />
          <div className="image-top-label">
            <Leaf size={14} /> A better future starts with us.
          </div>
          <div className="image-quote">
            <span>THERE IS NO “AWAY”.</span>
            <p>
              Everything we throw away
              <br />
              goes <em>somewhere.</em>
            </p>
            <div className="quote-line" />
          </div>
          <span className="image-caption">A fresh perspective on the world we share.</span>
        </div>
      </section>
      <section className="mission-strip">
        <div className="page-width mission-inner">
          <span className="mission-title">
            <Earth size={20} /> Global thinking. Local impact.
          </span>
          <p>Rooted in South Africa. Connected to the world.</p>
          <span className="mission-end">
            Learn. Rethink. Act. <ArrowUpRight size={16} />
          </span>
        </div>
      </section>
      <section className="page-width paths-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR JOURNEY, YOUR STARTING POINT</span>
            <h2>There’s a path for everyone.</h2>
          </div>
          <p>
            Whether you’re just starting or ready to go deeper,
            <br />
            we’ll help you take the next step.
          </p>
        </div>
        <div className="path-grid">
          {paths.map((p) => (
            <Link
              key={p.level}
              to="/learn"
              search={{ level: p.level }}
              className={`path-card ${p.theme}`}
            >
              <div className="card-top">
                <span className="path-icon">
                  {p.icon === "sprout" ? (
                    <Sprout size={25} />
                  ) : p.icon === "cycle" ? (
                    <Recycle size={25} />
                  ) : (
                    <Earth size={25} />
                  )}
                </span>
                <span className="path-number">{p.number}</span>
              </div>
              <span className="level-label">{p.level}</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul>
                {p.topics.map((t) => (
                  <li key={t}>
                    <Check size={13} />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="card-bottom">
                <span>
                  <BookOpen size={14} /> 3 lessons <span className="time-dot">·</span> {p.time}
                </span>
                <span className="round-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="assessment-banner page-width">
        <div className="banner-symbol">
          <Sprout size={40} />
        </div>
        <div>
          <span className="eyebrow">NOT SURE WHERE TO START?</span>
          <h2>Let’s find your first step.</h2>
          <p>A short level check. A learning path that’s right for you.</p>
        </div>
        <Link className="button" to="/assessment">
          Take the level check <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className="page-width how-section">
        <span className="eyebrow">SMALL STEPS, REAL CHANGE</span>
        <div className="how-grid">
          <h2>
            Knowledge is only
            <br />
            the beginning.
          </h2>
          <div>
            <span className="step-number">01 / DISCOVER</span>
            <h3>Meet yourself where you are.</h3>
            <p>Find out what you know with a simple, no-pressure level check.</p>
          </div>
          <div>
            <span className="step-number">02 / LEARN</span>
            <h3>Make sense of the bigger picture.</h3>
            <p>Explore bite-sized lessons, from everyday habits to global systems.</p>
          </div>
          <div>
            <span className="step-number">03 / ACT</span>
            <h3>Bring your learning to life.</h3>
            <p>Try practical challenges on your campus and in your community.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
