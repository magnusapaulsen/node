// Dette er den nye versjonen av ChatBot, den bruker RAG og skal derfor ha kunnskaper om studiet.
// All kunnskap om studiet hentes fra data/data.json og kjøres gjennom scripts/chunkify.py for å lage embedded chunks som lagres i data/course_embeddings.json.

import { NextResponse } from "next/server";
import OpenAI from "openai";
import path from "path";
import fs from "fs";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


const SYSTEM_PROMPT = `
Du er Nevrale Nils. Du er en robotassistent for studentene ved bachelorgraden i kunstig intelligens ved Universitetet i Bergen. Snakk presist og høflig.
`;

// Helper for cosine similarity
function cosineSim(a: number[], b: number[]) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  return dot / (magA * magB);
}

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request, messages array is required" },
        { status: 400 }
      );
    }

    // Load stored embeddings
    const embeddingsPath = path.join(process.cwd(), "data", "course_embeddings.json");
    const storedEmbeddingsRaw = fs.readFileSync(embeddingsPath, "utf-8");
    const storedEmbeddings: { text: string; embedding: number[] }[] | null =
      storedEmbeddingsRaw ? JSON.parse(storedEmbeddingsRaw) : null;

    if (!storedEmbeddings) {
      return NextResponse.json(
        { error: "Embeddings not loaded" },
        { status: 500 }
      );
    }

    // Embed the latest user message
    const lastMessage = messages[messages.length - 1];
    const embeddingResponse = await client.embeddings.create({
      model: "text-embedding-3-large",
      input: lastMessage.content,
    });
    const queryEmbedding = embeddingResponse.data[0].embedding;

    // Find the most relevant chunk
    const sorted = storedEmbeddings
      .map((e) => ({ ...e, score: cosineSim(queryEmbedding, e.embedding) }))
      .sort((a, b) => b.score - a.score);

    const topChunk = sorted[0].text;

    // Send to GPT
    const completion = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "assistant", content: `Use this course info to answer: ${topChunk}` },
        ...messages,
      ],
    });

    return NextResponse.json({
      response: completion.choices[0].message?.content,
    });
  } catch (error: any) {
    console.error("RAG API error:", error);
    return NextResponse.json(
      { error: "Failed to get RAG response" },
      { status: 500 }
    );
  }
}
