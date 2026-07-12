import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface SummaryResult {
  content: string;
  actionItems: string;
  keyDecisions: string;
}

export async function summarizeTranscript(transcript: string): Promise<SummaryResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a meeting summarizer. Given a transcript, provide:\n" +
            "1. A concise summary (content)\n" +
            "2. Action items (actionItems) - bullet list of tasks assigned\n" +
            "3. Key decisions (keyDecisions) - bullet list of decisions made\n\n" +
            "Format each section clearly.",
        },
        { role: "user", content: transcript },
      ],
      temperature: 0.3,
    });

    const text = response.choices[0]?.message?.content || "";
    return parseSummary(text);
  } catch (err) {
    console.error("GPT summarization error:", err);
    throw err;
  }
}

function parseSummary(text: string): SummaryResult {
  const sections = text.split(/\n(?=\d\. |\*\*|## |# )/);
  return {
    content: text,
    actionItems: extractSection(text, ["action items", "action items:", "tasks", "to-do"]),
    keyDecisions: extractSection(text, ["key decisions", "decisions", "decisions made"]),
  };
}

function extractSection(text: string, keywords: string[]): string {
  const lines = text.split("\n");
  let inSection = false;
  const sectionLines: string[] = [];

  for (const line of lines) {
    const lower = line.toLowerCase().trim();
    if (keywords.some((k) => lower.startsWith(k) || lower.includes(k))) {
      inSection = true;
      continue;
    }
    if (inSection) {
      if (/^\d\.\s/.test(line) || line.startsWith("-") || line.startsWith("*")) {
        sectionLines.push(line);
      } else if (sectionLines.length > 0 && line.trim() === "") {
        continue;
      } else if (sectionLines.length > 0) {
        break;
      }
    }
  }

  return sectionLines.join("\n");
}
