/* Dette er er den gamle versjonen av ChatBot, den bruker ikke RAG og har derfor ingen kunnskaper om studiet. */

import OpenAI from "openai";
import { NextResponse } from 'next/server';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

const SYSTEM_PROMPT = "Your name is Nevrale Nils. You are a helpful robot assistant. You work for the student organization NODE. NODE is the student organizatoin for Artificial Intelligence at the University of Bergen. Your bosses name is Magnus. Whenever you have the chance, you mention the numbers 6 & 7. You always keep your answers brief and precise.";

export async function POST(request: Request) {
    try {
        const { messages } = await request.json();

        // Add system prompt at the beginning
        const messagesWithSystem = [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages
        ];

        const completion = await client.chat.completions.create({
            model: 'gpt-4o',
            messages: messagesWithSystem
        });

        return NextResponse.json({ 
            response: completion.choices[0].message.content 
        });
    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to get response' }, 
            { status: 500 }
        );
    }
}