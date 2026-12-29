import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Download, Plus, Trash2, Pencil } from "lucide-react";
import { metadata, type Question } from "@/lib/learning";
import { useMutation, useQuery, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import {
  getQuestions,
  editorAccess,
  saveQuestion,
  removeQuestion,
  questionSchema,
} from "@/lib/questions.functions";
import { Link } from "@tanstack/react-router";
export const Route = createFileRoute("/questions")({
  loader: ({ context }) =>
    context.queryClient.ensureQueryData({ queryKey: ["questions"], queryFn: () => getQuestions() }),
  head: () =>
    metadata(
      "Question studio",
      "Securely manage WasteWise’s assessment questions and download a backup.",
    ),
  errorComponent: () => (
    <main className="narrow-page">
      <h1>The editor couldn’t load.</h1>
      <p>Please refresh to try again.</p>
    </main>
  ),
  notFoundComponent: () => <main className="narrow-page">Editor not found.</main>,
  component: Studio,
});
function Studio() {
  const queryClient = useQueryClient();
  const { data: bank } = useSuspenseQuery({
    queryKey: ["questions"],
    queryFn: () => getQuestions(),
  });
  const [signedIn, setSignedIn] = useState(false);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState<string | undefined>();
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSignedIn(!!data.session);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(!!session));
    return () => data.subscription.unsubscribe();
  }, []);
  const accessFn = useServerFn(editorAccess);
  const { data: allowed, isPending: checking } = useQuery({
    queryKey: ["editor-access", signedIn],
    queryFn: () => accessFn(),
    enabled: signedIn,
  });
  const saveFn = useServerFn(saveQuestion);
  const removeFn = useServerFn(removeQuestion);
  const save = useMutation({
    mutationFn: saveFn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["questions"] });
      setPrompt("");
      setOptions(["", "", "", ""]);
      setExplanation("");
      setEditing(undefined);
      setNotice("Question saved. Students will see it when they start their next level check.");
    },
    onError: () =>
      setNotice("The question could not be saved. Check your editor access and try again."),
  });
  const remove = useMutation({
    mutationFn: removeFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["questions"] }),
    onError: () => setNotice("The question could not be removed."),
  });
  const [prompt, setPrompt] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correct, setCorrect] = useState(0);
  const [group, setGroup] = useState<Question["group"]>("basic");
  const [explanation, setExplanation] = useState("");
  const [notice, setNotice] = useState("");
  function download() {
    const blob = new Blob([JSON.stringify(bank, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wastewise-questions.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    setNotice("Your backup question file is ready.");
  }
  if (!ready)
    return (
      <main className="narrow-page">
        <p>Checking editor access…</p>
      </main>
    );
  if (!signedIn)
    return (
      <main className="narrow-page">
        <span className="eyebrow">FOR THE PEOPLE BEHIND THE LEARNING</span>
        <h1>Your private question studio.</h1>
        <p className="page-intro">
          Sign in to manage the questions students see. Only the authorised owner can change the
          assessment.
        </p>
        <Link className="button" to="/login">
          Sign in to the editor
        </Link>
      </main>
    );
  if (checking)
    return (
      <main className="narrow-page">
        <p>Checking your permissions…</p>
      </main>
    );
  if (!allowed)
    return (
      <main className="narrow-page">
        <h1>Editor access is restricted.</h1>
        <p className="page-intro">
          You’re signed in, but your account has not been authorised to manage questions. The site
          owner’s account must be approved before editing is available.
        </p>
        <button className="button" onClick={() => supabase.auth.signOut()}>
          Sign out
        </button>
      </main>
    );
  return (
    <main className="narrow-page">
      <span className="eyebrow">MAKE ROOM FOR YOUR IDEAS</span>
      <h1>Your question studio.</h1>
      <p className="page-intro">
        Add or edit questions for all students. Changes are saved online. Download a copy whenever
        you need a backup.
      </p>
      <button className="text-link" onClick={() => supabase.auth.signOut()}>
        Sign out
      </button>
      <form
        className="studio-form"
        onSubmit={(e) => {
          e.preventDefault();
          const validated = questionSchema.safeParse({
            prompt,
            options,
            correct,
            group,
            explanation,
          });
          if (!validated.success) {
            setNotice(
              "Please complete every field. Questions may contain up to 500 characters, options up to 300, and explanations up to 2,000.",
            );
            return;
          }
          save.mutate({
            data: {
              ...(editing ? { id: editing } : {}),
              prompt,
              options,
              correct,
              group,
              explanation,
            },
          });
        }}
      >
        <label>
          Question
          <input
            maxLength={500}
            required
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="What would you like to ask?"
          />
        </label>
        {options.map((option, i) => (
          <label key={i}>
            Option {String.fromCharCode(65 + i)}
            <div className="option-input">
              <input
                maxLength={300}
                required
                value={option}
                onChange={(e) => setOptions(options.map((o, j) => (j === i ? e.target.value : o)))}
              />
              <label className="correct-label">
                <input
                  type="radio"
                  name="correct"
                  checked={correct === i}
                  onChange={() => setCorrect(i)}
                />
                Correct
              </label>
            </div>
          </label>
        ))}
        <fieldset>
          <legend>Question level</legend>
          <label className="inline-label">
            <input
              type="radio"
              name="group"
              checked={group === "basic"}
              onChange={() => setGroup("basic")}
            />{" "}
            Basic
          </label>
          <label className="inline-label">
            <input
              type="radio"
              name="group"
              checked={group === "deeper"}
              onChange={() => setGroup("deeper")}
            />{" "}
            Deeper
          </label>
        </fieldset>
        <label>
          Explanation
          <textarea
            maxLength={2000}
            required
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Explain why the answer is correct."
          />
        </label>
        <button type="submit" className="button" disabled={save.isPending}>
          <Plus size={17} />
          {save.isPending ? "Saving…" : editing ? "Save changes" : "Add question"}
        </button>
      </form>
      {notice && (
        <p role="status" className="notice">
          {notice}
        </p>
      )}
      <div className="studio-bank-title">
        <h2>Question bank ({bank.length} questions)</h2>
        <button className="button small" onClick={download}>
          <Download size={16} />
          Download question file
        </button>
      </div>
      {bank.map((q) => (
        <div className="bank-item" key={q.id}>
          <div>
            <span className="level-label">{q.group}</span>
            <p>{q.prompt}</p>
          </div>
          <button
            className="icon-button"
            aria-label={`Edit ${q.prompt}`}
            onClick={() => {
              setEditing(q.id);
              setPrompt(q.prompt);
              setOptions(q.options);
              setCorrect(q.correct);
              setGroup(q.group);
              setExplanation(q.explanation);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Pencil size={17} />
          </button>
          <button
            className="icon-button"
            aria-label={`Remove ${q.prompt}`}
            disabled={remove.isPending}
            onClick={() => {
              if (window.confirm("Remove this question from the student assessment?"))
                remove.mutate({ data: { id: q.id } });
            }}
          >
            <Trash2 size={17} />
          </button>
        </div>
      ))}
    </main>
  );
}
