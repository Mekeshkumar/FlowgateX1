'use server';

/**
 * @fileOverview Summarizes event feedback using AI to identify areas for improvement.
 *
 * - summarizeEventFeedback - A function that summarizes event feedback.
 * - SummarizeEventFeedbackInput - The input type for the summarizeEventFeedback function.
 * - SummarizeEventFeedbackOutput - The return type for the summarizeEventFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeEventFeedbackInputSchema = z.object({
  feedback: z
    .string()
    .describe('A comma separated list of event feedback from attendees.'),
});
export type SummarizeEventFeedbackInput = z.infer<typeof SummarizeEventFeedbackInputSchema>;

const SummarizeEventFeedbackOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the event feedback.'),
});
export type SummarizeEventFeedbackOutput = z.infer<typeof SummarizeEventFeedbackOutputSchema>;

export async function summarizeEventFeedback(input: SummarizeEventFeedbackInput): Promise<SummarizeEventFeedbackOutput> {
  return summarizeEventFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeEventFeedbackPrompt',
  input: {schema: SummarizeEventFeedbackInputSchema},
  output: {schema: SummarizeEventFeedbackOutputSchema},
  prompt: `You are an AI assistant helping event organizers understand attendee feedback.

  Please provide a concise summary of the following feedback:

  {{feedback}}`,
});

const summarizeEventFeedbackFlow = ai.defineFlow(
  {
    name: 'summarizeEventFeedbackFlow',
    inputSchema: SummarizeEventFeedbackInputSchema,
    outputSchema: SummarizeEventFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
