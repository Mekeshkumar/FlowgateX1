'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating event descriptions based on event details.
 *
 * It includes:
 * - `generateEventDescription`: A function that triggers the event description generation flow.
 * - `GenerateEventDescriptionInput`: The input type for the `generateEventDescription` function, defining the structure of event details.
 * - `GenerateEventDescriptionOutput`: The output type for the `generateEventDescription` function, defining the structure of the generated event description.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the event details
const GenerateEventDescriptionInputSchema = z.object({
  title: z.string().describe('The title of the event.'),
  category: z.string().describe('The category of the event (e.g., music, sports, technology).'),
  startDate: z.string().describe('The start date and time of the event.'),
  venueName: z.string().describe('The name of the event venue.'),
  description: z.string().optional().describe('Existing event description.'),
  targetAudience: z.string().describe('The target audience for this event.'),
  keyAttractions: z.string().describe('Key attractions or features of the event.'),
});

export type GenerateEventDescriptionInput = z.infer<typeof GenerateEventDescriptionInputSchema>;

// Define the output schema for the generated event description
const GenerateEventDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated event description.'),
});

export type GenerateEventDescriptionOutput = z.infer<typeof GenerateEventDescriptionOutputSchema>;


// Exported function to trigger the event description generation flow
export async function generateEventDescription(input: GenerateEventDescriptionInput): Promise<GenerateEventDescriptionOutput> {
  return generateEventDescriptionFlow(input);
}


// Define the prompt for generating the event description
const generateEventDescriptionPrompt = ai.definePrompt({
  name: 'generateEventDescriptionPrompt',
  input: {schema: GenerateEventDescriptionInputSchema},
  output: {schema: GenerateEventDescriptionOutputSchema},
  prompt: `You are an expert marketing assistant specializing in crafting compelling event descriptions. Based on the event details provided, generate a captivating and informative description to attract attendees.

Event Title: {{{title}}}
Category: {{{category}}}
Start Date: {{{startDate}}}
Venue: {{{venueName}}}
Existing Description: {{{description}}}
Target Audience: {{{targetAudience}}}
Key Attractions: {{{keyAttractions}}}

Write a new description for the event that is concise, engaging, and highlights the key attractions for the target audience. The tone should be exciting and persuasive, encouraging potential attendees to register or buy tickets. The description should be no more than 200 words.
`,
});

// Define the Genkit flow for generating event descriptions
const generateEventDescriptionFlow = ai.defineFlow(
  {
    name: 'generateEventDescriptionFlow',
    inputSchema: GenerateEventDescriptionInputSchema,
    outputSchema: GenerateEventDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateEventDescriptionPrompt(input);
    return output!;
  }
);
