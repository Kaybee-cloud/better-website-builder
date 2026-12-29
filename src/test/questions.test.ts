import { describe, it, expect } from "vitest";
import { questionSchema } from "@/lib/questions.functions";
describe("Editor question validation", () => {
  const valid = {
    prompt: "What prevents waste?",
    options: ["Reuse", "Discard", "Burn", "Dump"],
    correct: 0,
    group: "basic",
    explanation: "Reuse keeps materials useful.",
  };
  it("accepts a complete four-option question", () =>
    expect(questionSchema.safeParse(valid).success).toBe(true));
  it("rejects an answer outside the options", () =>
    expect(questionSchema.safeParse({ ...valid, correct: 4 }).success).toBe(false));
  it("rejects empty options and explanations", () => {
    expect(questionSchema.safeParse({ ...valid, options: ["", "", "", ""] }).success).toBe(false);
    expect(questionSchema.safeParse({ ...valid, explanation: "" }).success).toBe(false);
  });
});
