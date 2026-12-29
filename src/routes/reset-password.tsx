import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { metadata } from "@/lib/learning";
export const Route = createFileRoute("/reset-password")({
  head: () => metadata("Reset password", "Reset your WasteWise editor password securely."),
  component: Reset,
});
function Reset() {
  const [recovery, setRecovery] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setRecovery(window.location.hash.includes("type=recovery"));
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <main className="narrow-page">
      <h1>{recovery ? "Choose a new password." : "Reset your password."}</h1>
      <p className="page-intro">
        {recovery
          ? "Use at least eight characters."
          : "Enter your account email and we’ll send a reset link."}
      </p>
      <form
        className="auth-form"
        onSubmit={async (e) => {
          e.preventDefault();
          const result = recovery
            ? await supabase.auth.updateUser({ password })
            : await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + "/reset-password",
              });
          setNotice(
            result.error
              ? "The request could not be completed. Please try again."
              : recovery
                ? "Your password has been updated."
                : "If an account exists for this email, a reset link is on its way.",
          );
        }}
      >
        {recovery ? (
          <label>
            New password
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        ) : (
          <label>
            Email address
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        )}
        <button className="button">{recovery ? "Update password" : "Send reset link"}</button>
        <Link to="/login" className="text-link">
          Back to sign in
        </Link>
      </form>
      {notice && (
        <p className="notice" role="status">
          {notice}
        </p>
      )}
    </main>
  );
}
