'use server';

/**
 * @fileOverview A flow for generating personalized fitness tips using AI.
 *
 * - generateFitnessTip - A function that generates a personalized fitness tip.
 * - GenerateFitnessTipInput - The input type for the generateFitnessTip function.
 * - GenerateFitnessTipOutput - The return type for the generateFitnessTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFitnessTipInputSchema = z.object({
  fitnessGoal: z.string().describe('The user\'s fitness goal, e.g., lose weight, gain muscle, improve endurance.'),
  experienceLevel: z.enum(['beginner', 'intermediate', 'advanced']).describe('The user\'s fitness experience level.'),
  availableTime: z.string().describe('The amount of time the user has available for exercise per week, e.g., 30 minutes, 1 hour, 5 hours.'),
  equipmentAvailable: z.string().describe('The equipment the user has access to, e.g., dumbbells, treadmill, gym access, none.'),
});
export type GenerateFitnessTipInput = z.infer<typeof GenerateFitnessTipInputSchema>;

const GenerateFitnessTipOutputSchema = z.object({
  tip: z.string().describe('A personalized fitness tip based on the user\'s input.'),
});
export type GenerateFitnessTipOutput = z.infer<typeof GenerateFitnessTipOutputSchema>;

export async function generateFitnessTip(input: GenerateFitnessTipInput): Promise<GenerateFitnessTipOutput> {
  return generateFitnessTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFitnessTipPrompt',
  input: {schema: GenerateFitnessTipInputSchema},
  output: {schema: GenerateFitnessTipOutputSchema},
  prompt: `You are a personal fitness coach. A user will provide their fitness goal, fitness level, time available and equipment available.
  Provide a single, actionable fitness tip tailored to the user\'s specific situation.

  Fitness Goal: {{{fitnessGoal}}}
  Experience Level: {{{experienceLevel}}}
  Available Time: {{{availableTime}}}
  Equipment Available: {{{equipmentAvailable}}}

  Fitness Tip:`,
});

const generateFitnessTipFlow = ai.defineFlow(
  {
    name: 'generateFitnessTipFlow',
    inputSchema: GenerateFitnessTipInputSchema,
    outputSchema: GenerateFitnessTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
