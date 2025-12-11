'use server';

/**
 * @fileOverview An AI agent that answers questions about specific events.
 *
 * - chatbotAnswerEventQueries - A function that handles answering questions about events.
 * - ChatbotAnswerEventQueriesInput - The input type for the chatbotAnswerEventQueries function.
 * - ChatbotAnswerEventQueriesOutput - The return type for the chatbotAnswerEventQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAnswerEventQueriesInputSchema = z.object({
  eventId: z.string().describe('The ID of the event to query.'),
  query: z.string().describe('The question about the event.'),
});
export type ChatbotAnswerEventQueriesInput = z.infer<
  typeof ChatbotAnswerEventQueriesInputSchema
>;

const ChatbotAnswerEventQueriesOutputSchema = z.object({
  answer: z.string().describe('The answer to the event query.'),
});
export type ChatbotAnswerEventQueriesOutput = z.infer<
  typeof ChatbotAnswerEventQueriesOutputSchema
>;

export async function chatbotAnswerEventQueries(
  input: ChatbotAnswerEventQueriesInput
): Promise<ChatbotAnswerEventQueriesOutput> {
  return chatbotAnswerEventQueriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAnswerEventQueriesPrompt',
  input: {schema: ChatbotAnswerEventQueriesInputSchema},
  output: {schema: ChatbotAnswerEventQueriesOutputSchema},
  prompt: `You are an AI chatbot assistant specializing in answering questions about events.

  You will be given an event ID and a question about the event. Answer the question based on your knowledge of events.
  If you do not know the answer, say you do not know.

  Event ID: {{{eventId}}}
  Question: {{{query}}}`,
});

const chatbotAnswerEventQueriesFlow = ai.defineFlow(
  {
    name: 'chatbotAnswerEventQueriesFlow',
    inputSchema: ChatbotAnswerEventQueriesInputSchema,
    outputSchema: ChatbotAnswerEventQueriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
