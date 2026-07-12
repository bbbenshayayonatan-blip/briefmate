import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function transcribeAudio(audioUrl: string): Promise<string> {
  try {
    const response = await fetch(audioUrl);
    if (!response.ok) throw new Error(`Failed to fetch audio: ${response.statusText}`);
    const audioBlob = await response.blob();
    const file = new File([audioBlob], "audio.mp3", { type: audioBlob.type || "audio/mpeg" });

    const transcription = await openai.audio.transcriptions.create({
      model: "whisper-1",
      file,
      response_format: "text",
    });

    return transcription as string;
  } catch (err) {
    console.error("Whisper transcription error:", err);
    throw err;
  }
}
