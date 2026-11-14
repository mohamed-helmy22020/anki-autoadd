import { LANGUAGES } from "../../../settings/languages.js";

export const SYSTEM_PROMPT =
  "You are a professional translator. Return only the translated text, without quotes, explanations, or the original.";

function languageLabel(code) {
  if (!code || code === "auto") return "the original language";
  return LANGUAGES.find((language) => language.code === code)?.name || code;
}

export function buildPrompt(sentence, source, target) {
  return `You are a professional ${languageLabel(source)} (${source}) to ${languageLabel(target)} (${target}) translator. Your goal is to accurately convey the meaning and nuances of the original ${languageLabel(source)} text while adhering to ${languageLabel(target)} grammar, vocabulary, and cultural sensitivities.
Produce only the ${languageLabel(target)} translation, without any additional explanations or commentary. Please translate the following ${languageLabel(source)} text into ${languageLabel(target)}:


${sentence}`;
}

export function cleanTranslation(value) {
  let text = String(value ?? "").trim();
  text = text
    .replace(/^```(?:\w+)?\s*/, "")
    .replace(/\s*```$/, "")
    .trim();
  if (
    (text.startsWith('"') && text.endsWith('"')) ||
    (text.startsWith("“") && text.endsWith("”"))
  ) {
    text = text.slice(1, -1).trim();
  }
  return text;
}
