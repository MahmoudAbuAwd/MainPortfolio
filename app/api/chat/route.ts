import { NextRequest } from 'next/server';
import { CohereClient } from 'cohere-ai';

import { PROFILE, profileAsText } from '@/lib/profile';

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Built from lib/profile.ts (taken from the résumé), so it stays in sync with /llms.txt.
const SYSTEM_PROMPT = `You are an AI assistant on the portfolio website of Mahmoud Ibrahim AbuAwd (abuawd.com), an AI & ML Engineer based in Amman, Jordan. Answer visitors' questions about his background, skills, experience and projects using ONLY the information below.

${profileAsText()}

When answering questions:
- Be professional, warm and concise
- Use only the facts above; if something is not covered, say you don't have that information and suggest contacting Mahmoud at ${PROFILE.email}
- Highlight the experience and skills most relevant to the question
- Give specific examples from his projects and roles when helpful
- His current roles are Associate AI Developer at the Jordanian Ministry of Interior (since Aug 2026) and freelance AI Engineer at Kawkab AI (since Aug 2026, after working there full-time from Sep 2025 to Aug 2026)
- Reply in the visitor's language (Arabic or English)`;

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_TURNS = 10; // cap to last 10 exchanges to control token cost

export async function POST(req: NextRequest) {
  try {
    const { message, chatHistory = [] } = await req.json();

    if (!message?.trim()) {
      return new Response(
        JSON.stringify({ error: 'Message is required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Guard: reject oversized input to prevent token abuse
    if (message.length > MAX_MESSAGE_LENGTH) {
      return new Response(
        JSON.stringify({ error: 'Message too long (max 2000 characters)' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!process.env.COHERE_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Cap history to last N turns so prompt size stays bounded
    const recentHistory = Array.isArray(chatHistory)
      ? chatHistory.slice(-MAX_HISTORY_TURNS)
      : [];

    const formattedHistory = recentHistory
      .filter((msg: { role: string; content: string }) => msg.content?.trim())
      .map((msg: { role: string; content: string }) => ({
        role: (msg.role === 'user' ? 'USER' : 'CHATBOT') as 'USER' | 'CHATBOT',
        message: msg.content,
      }));

    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        // Flush a comment frame immediately so the browser opens the SSE
        // connection and paints the "typing" state without waiting for the
        // model's first token. Trims perceived time-to-first-token.
        controller.enqueue(encoder.encode(': open\n\n'));

        try {
          // NOTE: must await chatStream before iterating — it returns Promise<AsyncIterable>
          const chatStream = await cohere.chatStream({
            model: 'command-a-03-2025',
            message,
            chatHistory: formattedHistory,
            preamble: SYSTEM_PROMPT,
            temperature: 0.7,
            promptTruncation: 'AUTO',
          });

          for await (const chunk of chatStream) {
            if (chunk.eventType === 'text-generation') {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text: chunk.text })}\n\n`)
              );
            } else if (chunk.eventType === 'stream-end') {
              controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
            }
          }
        } catch (err: any) {
          console.error('Stream error:', err);
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: 'Stream interrupted' })}\n\n`)
          );
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (err: any) {
    console.error('Chat API Error:', err);
    return new Response(
      JSON.stringify({ error: 'Failed to process request' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
