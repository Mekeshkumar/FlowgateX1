import { config } from 'dotenv';
config();

import '@/ai/flows/generate-event-descriptions.ts';
import '@/ai/flows/summarize-event-feedback.ts';
import '@/ai/flows/chatbot-answer-event-queries.ts';