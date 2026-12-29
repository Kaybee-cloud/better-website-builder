import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { metadata } from "@/lib/learning";
export const Route = createFileRoute("/login")({
  head: () =>
    metadata("Editor sign in", "Sign in securely to the WasteWise private question editor."),
  component: Login,
});
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signup, setSignup] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate({ to: "/questions" });
    });
    return () => data.subscription.unsubscribe();
  }, [navigate]);
  async function social(provider: "google" | "lovable") {
    const result = await lovable.auth.signInWithOAuth(provider, {
      redirect_uri: window.location.origin + "/login",
    });
    if (result.error) setNotice("Sign-in could not be completed. Please try again.");
  }
  return (
    <main className="narrow-page">
      <span className="eyebrow">YOUR PRIVATE WORKSPACE</span>
      <h1>{signup ? "Create your editor account." : "Welcome back."}</h1>
      <p className="page-intro">
        An account does not automatically grant editor access. Only the authorised owner can manage
        assessment questions.
      </p>
      <form
        className="auth-form"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          const result = signup
            ? await supabase.auth.signUp({
                email,
                password,
                options: { emailRedirectTo: window.location.origin + "/login" },
              })
            : await supabase.auth.signInWithPassword({ email, password });
          setBusy(false);
          if (result.error)
            setNotice(
              signup
                ? "Your account could not be created. Try again or sign in if you already have an account."
                : "Sign-in failed. Check your email and password.",
            );
          else if (signup && !result.data.session)
            setNotice("Check your email and confirm your account before signing in.");
          else navigate({ to: "/questions" });
        }}
      >
        <label>
          Email address
          <input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            required
            type="password"
            minLength={8}
            autoComplete={signup ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button className="button" disabled={busy}>
          {busy ? "Please wait…" : signup ? "Create account" : "Sign in"}
        </button>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            setSignup(!signup);
            setNotice("");
          }}
        >
          {signup ? "Already have an account? Sign in" : "New here? Create an account"}
        </button>
        <Link to="/reset-password" className="text-link">
          Forgot password?
        </Link>
        <div className="auth-divider">or</div>
        <Button
          className="provider-button google-button"
          variant="outline"
          type="button"
          onClick={() => social("google")}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
          </svg>
          Continue with Google
        </Button>
        <Button
          className="provider-button"
          variant="outline"
          type="button"
          onClick={() => social("lovable")}
        >
          <LovableMark />
          Continue with Lovable
        </Button>
      </form>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
    </main>
  );
}
