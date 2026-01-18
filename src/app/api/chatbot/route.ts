import { NextRequest, NextResponse } from 'next/server';
import { generateChatbotResponse } from '@/ai/chatbot-flow';

export async function POST(request: NextRequest) {
  try {
    const { query, context } = await request.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const result = await generateChatbotResponse({ query, context });

    return NextResponse.json({ response: result.response });
  } catch (error) {
    console.error('Error generating chatbot response:', error);
    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}