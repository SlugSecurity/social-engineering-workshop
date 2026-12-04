// Workshop login: the questions come from workshop.config.json at the project root.
// The build turns each accepted answer into a fingerprint (see vite.config.ts), so the
// answers themselves are never part of the pages people download.

export type WorkshopQuestion = {
  question: string;
  /** SHA-256 fingerprints of the accepted answers, after normalizeAnswer. */
  answerHashes: string[];
};

export type Workshop = {
  showWhichAnswersAreWrong: boolean;
  questions: WorkshopQuestion[];
};

declare const __WORKSHOP__: Workshop;

export function getWorkshop(): Workshop {
  return __WORKSHOP__;
}

/** Case, spacing and punctuation never matter: "Fiat Slug!" equals "fiat slug". */
export function normalizeAnswer(answer: string): string {
  return answer.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export async function hashAnswer(answer: string): Promise<string> {
  const bytes = new TextEncoder().encode(normalizeAnswer(answer));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

export type CheckResult = {
  passed: boolean;
  correctCount: number;
  /** Indexes of the questions answered wrongly. */
  wrong: number[];
};

/** A visitor passes only when every question is answered correctly. */
export async function checkAnswers(
  questions: WorkshopQuestion[],
  answers: string[],
): Promise<CheckResult> {
  const wrong: number[] = [];
  for (const [index, question] of questions.entries()) {
    const hash = await hashAnswer(answers[index] ?? "");
    if (!question.answerHashes.includes(hash)) wrong.push(index);
  }
  return {
    passed: questions.length > 0 && wrong.length === 0,
    correctCount: questions.length - wrong.length,
    wrong,
  };
}

export const PASSED_KEY = "slow-lane-workshop-passed";
