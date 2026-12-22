"use strict";

// Catches meaningless text in AI tool forms, such as "adsfsafsafsaf" or
// "1232344", so the user gets a clear message instead of a made-up AI answer.
// It is deliberately lenient: real words, acronyms (SQL, AWS), names and
// mixed text like "Node.js 18" all pass.

const KEYBOARD_RUNS = [
  "qwertyuiop", "asdfghjkl", "zxcvbnm", "1234567890",
];

function hasKeyboardRun(word) {
  for (const row of KEYBOARD_RUNS) {
    for (let i = 0; i + 4 <= row.length; i += 1) {
      const run = row.slice(i, i + 4);
      if (word.includes(run) || word.includes([...run].reverse().join(""))) return true;
    }
  }
  return false;
}

function hasRepeatedChunk(word) {
  return /(.{2,4})\1\1/.test(word) || /(.)\1\1\1/.test(word);
}

function isGibberishWord(raw) {
  const word = raw.toLowerCase().replace(/[^a-z]/g, "");
  if (word.length < 5) return false;
  if (!/[aeiouy]/.test(word)) return true;
  if (/[^aeiouy]{5,}/.test(word)) return true;
  if (hasRepeatedChunk(word)) return true;
  if (hasKeyboardRun(word)) return true;
  const vowels = (word.match(/[aeiouy]/g) || []).length;
  return word.length >= 8 && vowels / word.length < 0.2;
}

// Returns a problem description for one value, or "" when it looks fine.
function describeProblem(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const letters = (text.match(/\p{L}/gu) || []).length;
  if (letters === 0) return "must contain words, not only numbers or symbols";
  const words = text.split(/[\s,;/|]+/).filter((w) => /\p{L}/u.test(w));
  const latinWords = words.filter((w) => /[a-z]/i.test(w));
  if (!latinWords.length) return "";
  const gibberish = latinWords.filter(isGibberishWord).length;
  if (gibberish / latinWords.length > 0.5) return "doesn't look like real words";
  return "";
}

const LABELS = {
  jobRole: "Job role",
  role: "Role",
  targetRole: "Target role",
  currentRole: "Current role",
  location: "Location",
  skills: "Skills",
  jobTitle: "Job title",
  companyName: "Company name",
  candidateName: "Your name",
  experience: "Experience",
  jobDescription: "Job description",
  careerGoal: "Career goal",
};

// fields: { fieldName: value }. Returns the first error message, or "".
function checkMeaningfulText(fields) {
  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null) continue;
    const text = Array.isArray(value) ? value.join(" ") : String(value);
    const problem = describeProblem(text);
    if (problem) {
      return `${LABELS[key] || "This field"} ${problem}. Please enter real details.`;
    }
  }
  return "";
}

module.exports = { checkMeaningfulText, describeProblem, isGibberishWord };
