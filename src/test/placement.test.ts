import { describe, expect, it } from "vitest";
import { placement, questions } from "@/lib/learning";
describe("Learning placement", () => {
  it("starts learners in Foundations when fewer than three basic answers are correct", () => {
    const answers = Object.fromEntries(
      questions.map((q) => [q.id, q.group === "basic" ? -1 : q.correct]),
    );
    expect(placement(questions, answers)).toBe("Foundations");
  });
  it("places learners in Systems after three basic answers but fewer than three deeper answers", () => {
    const answers = { "1": 1, "2": 2, "3": 0, "4": 0, "5": 2, "6": 0, "7": 0, "8": 0 };
    expect(placement(questions, answers)).toBe("Systems");
  });
  it("places learners in Advanced after at least three correct in each group", () => {
    const answers = { "1": 1, "2": 2, "3": 0, "4": 0, "5": 2, "6": 0, "7": 3, "8": 0 };
    expect(placement(questions, answers)).toBe("Advanced");
  });
  it("does not place an unanswered or empty assessment in Advanced", () => {
    expect(placement(questions, {})).toBe("Foundations");
    expect(placement([], {})).toBe("Foundations");
  });
});
