import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowLeft, Check, Sprout } from "lucide-react";
import { metadata, placement } from "@/lib/learning";
import { getQuestions } from "@/lib/questions.functions";
export const Route = createFileRoute("/assessment")({
  loader: () => getQuestions(),
  notFoundComponent: () => <main className="narrow-page">Assessment not found.</main>,
  errorComponent: () => (
    <main className="narrow-page">
      <h1>Questions couldn’t load.</h1>
      <p>Please refresh to try again.</p>
    </main>
  ),
  head: () =>
    metadata(
      "Find your level",
      "Take an waste knowledge check and discover your personalised learning path.",
    ),
  component: Assessment,
});
function Assessment() {
  const questions = Route.useLoaderData();
  // State is the information that changes while a student answers questions.
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  const currentQuestion = questions[index];
  const isLastQuestion = index === questions.length - 1;

  function selectAnswer(answerIndex: number) {
    if (!currentQuestion) return;
    setAnswers({ ...answers, [currentQuestion.id]: answerIndex });
  }

  function nextQuestion() {
    if (isLastQuestion) {
      setDone(true);
    } else {
      setIndex(index + 1);
    }
  }

  function restartAssessment() {
    setDone(false);
    setIndex(0);
    setAnswers({});
  }

  // Show the result and explanations once the final answer is submitted.
  if (done) {
    const level = placement(questions, answers);
    const score = questions.filter((item) => answers[item.id] === item.correct).length;
    return (
      <main className="narrow-page">
        <span className="eyebrow">YOUR NEXT CHAPTER</span>
        <div className="result-icon">
          <Sprout size={36} />
        </div>
        <h1>Your path: {level}</h1>
        <p className="page-intro">
          You answered {score} of {questions.length} questions correctly. This is a starting point,
          not a grade.
        </p>
        <Link className="button" to="/learn" search={{ level }}>
          Explore my {level.toLowerCase()} lessons <ArrowRight size={18} />
        </Link>
        <h2 className="review-heading">A little more understanding.</h2>
        {questions
          .filter((item) => answers[item.id] !== item.correct)
          .map((item) => (
            <article className="review-card" key={item.id}>
              <h3>{item.prompt}</h3>
              <p>
                <strong>Answer: {item.options[item.correct]}</strong>
              </p>
              <p>{item.explanation}</p>
            </article>
          ))}
        <button
          className="text-link"
          onClick={restartAssessment}
        >
          Retake the level check
        </button>
        <p className="session-note">
          Your result stays for this visit only. You can explore any path.
        </p>
      </main>
    );
  }
  if (!currentQuestion)
    return (
      <main className="narrow-page">
        <h1>New questions are on their way.</h1>
        <Link to="/learn">Explore the lessons instead</Link>
      </main>
    );
  return (
    <main className="narrow-page">
      <span className="eyebrow">A LITTLE SELF-DISCOVERY</span>
      <h1>Find your starting point.</h1>
      <p className="page-intro">
        {questions.length} questions. No pressure. Just a path that meets you where you are.
      </p>
      <div className="quiz-progress-label">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>{Math.round((index / questions.length) * 100)}% complete</span>
      </div>
      <div className="quiz-progress">
        <div style={{ width: `${(index / questions.length) * 100}%` }} />
      </div>
      <section className="quiz-card">
        <span className="level-label">
          {currentQuestion.group === "basic" ? "THE ESSENTIALS" : "THE BIGGER PICTURE"}
        </span>
        <h2>{currentQuestion.prompt}</h2>
        <div className="quiz-options" role="radiogroup" aria-label="Answer options">
          {currentQuestion.options.map((option, answerIndex) => (
            <button
              role="radio"
              aria-checked={answers[currentQuestion.id] === answerIndex}
              className={answers[currentQuestion.id] === answerIndex ? "quiz-option selected" : "quiz-option"}
              key={option}
              onClick={() => selectAnswer(answerIndex)}
            >
              <span className="option-letter">{String.fromCharCode(65 + answerIndex)}</span>
              {option}
              {answers[currentQuestion.id] === answerIndex && <Check size={18} />}
            </button>
          ))}
        </div>
        <div className="quiz-controls">
          <button className="text-link" disabled={index === 0} onClick={() => setIndex(index - 1)}>
            <ArrowLeft size={16} /> Back
          </button>
          <button
            className="button"
            disabled={answers[currentQuestion.id] === undefined}
            onClick={nextQuestion}
          >
            {isLastQuestion ? "See my learning path" : "Next question"}{" "}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
      <p className="session-note">A learning tool, not a formal academic assessment.</p>
    </main>
  );
}
