import { describe, expect, it } from "vitest";

import { checkAnswers, hashAnswer, normalizeAnswer, type WorkshopQuestion } from "@/lib/workshop";

async function makeQuestions(answerSets: string[][]): Promise<WorkshopQuestion[]> {
  return Promise.all(
    answerSets.map(async (answers, i) => ({
      question: `Question ${i + 1}`,
      answerHashes: await Promise.all(answers.map(hashAnswer)),
    })),
  );
}

const tenAnswers = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "a10"];

describe("workshop security questions", () => {
  it("passes only when all 10 answers are correct", async () => {
    const questions = await makeQuestions(tenAnswers.map((a) => [a]));

    const allRight = await checkAnswers(questions, tenAnswers);
    expect(allRight).toEqual({ passed: true, correctCount: 10, wrong: [] });

    const oneWrong = await checkAnswers(questions, [...tenAnswers.slice(0, 9), "nope"]);
    expect(oneWrong).toEqual({ passed: false, correctCount: 9, wrong: [9] });
  });

  it("fails when answers are left blank", async () => {
    const questions = await makeQuestions(tenAnswers.map((a) => [a]));
    const result = await checkAnswers(questions, []);
    expect(result.passed).toBe(false);
    expect(result.correctCount).toBe(0);
  });

  it("ignores capitals, spaces and punctuation, and accepts any listed answer", async () => {
    expect(normalizeAnswer("  Fiat  Slug! ")).toBe("fiatslug");
    const questions = await makeQuestions([["sea lion", "sea lions"]]);
    expect((await checkAnswers(questions, ["Sea Lions."])).passed).toBe(true);
    expect((await checkAnswers(questions, ["otter"])).passed).toBe(false);
  });
});
