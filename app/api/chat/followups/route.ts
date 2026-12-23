import { NextRequest } from 'next/server';
import { CohereClient } from 'cohere-ai';

import { profileAsText } from '@/lib/profile';

const cohere = new CohereClient({ token: process.env.COHERE_API_KEY });

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Everything the chatbot knows about Mahmoud (same source as the main route).
const MAHMOUD_PROFILE = profileAsText();

export async function POST(req: NextRequest) {
  try {
    const { question, answer } = await req.json();

    if (!question || !answer || !process.env.COHERE_API_KEY) {
      return Response.json({ suggestions: [] });
    }

    const response = await cohere.chat({
      model: 'command-a-03-2025',
      message: `You are generating follow-up questions for a portfolio chatbot. The chatbot ONLY knows the facts listed below about Mahmoud Ibrahim AbuAwd. You must suggest follow-up questions that can be answered using ONLY these facts — do not suggest questions about topics not covered here.

KNOWN FACTS ABOUT MAHMOUD:
${MAHMOUD_PROFILE}

The visitor just asked: "${question}"
The assistant just answered: "${answer.slice(0, 700)}"

Generate exactly 3 short, natural follow-up questions a recruiter or visitor might ask next, based strictly on the facts above. Each question must be answerable from the profile data.

Return ONLY a valid JSON array of 3 question strings. No explanation, no markdown, just the raw JSON array.
Example: ["What tools does he use for deployment?", "Tell me more about PhishGuard.", "Does he have any certifications?"]`,
      temperature: 0.5,
    });

    const text = response.text.trim();

    const match = text.match(/\[[\s\S]*?\]/);
    if (match) {
      const parsed = JSON.parse(match[0]);
      if (Array.isArray(parsed)) {
        return Response.json({ suggestions: parsed.slice(0, 3).map(String) });
      }
    }

    return Response.json({ suggestions: [] });
  } catch {
    return Response.json({ suggestions: [] });
  }
}
