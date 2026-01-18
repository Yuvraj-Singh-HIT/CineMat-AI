import { config } from 'dotenv';
config();

import '@/ai/ai-script-generation.ts';
import '@/ai/flows/tone-refinement.ts';
import '@/ai/flows/script-summarization.ts';
import '@/ai/chatbot-flow.ts';
