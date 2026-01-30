import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI client
// NOTE: This requires OPENAI_API_KEY in .env.local
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: Request) {
    try {
        const { recipient, subject, snippet, daysAgo } = await request.json();

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { error: "OpenAI API Key not configured" },
                { status: 500 }
            );
        }

        const prompt = `
      You are an expert copywriter for cold outreach.
      I sent an email to ${recipient} about "${subject}" ${daysAgo} days ago, but they haven't replied.
      
      Here is a snippet of the last email context: "${snippet}"

      Please write a short, polite, and professional follow-up email.
      - Keep it under 100 words.
      - Be non-intrusive but persuasive.
      - Do not imply they are ignoring me, assume they are busy.
      - Return ONLY the email body text, no subject line or explanations.
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: prompt }],
            model: "gpt-3.5-turbo", // Cost-effective for MVP
        });

        const draft = completion.choices[0].message.content?.trim();

        return NextResponse.json({ draft });

    } catch (error) {
        console.error("OpenAI Error:", error);
        return NextResponse.json(
            { error: "Failed to generate draft" },
            { status: 500 }
        );
    }
}
