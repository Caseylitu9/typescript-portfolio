'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest relevant skills based on the analysis
 * of a user's GitHub repositories.
 *
 * - suggestSkillsFromRepoAnalysis -  A function that takes repository details as input and suggests relevant skills.
 * - SuggestSkillsFromRepoAnalysisInput - The input type for the suggestSkillsFromRepoAnalysis function.
 * - SuggestSkillsFromRepoAnalysisOutput - The return type for the suggestSkillsFromRepoAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSkillsFromRepoAnalysisInputSchema = z.object({
  repoNames: z.array(z.string()).describe('An array of repository names.'),
  repoLanguages: z
    .array(z.string())
    .describe('An array of programming languages used in the repositories.'),
});

export type SuggestSkillsFromRepoAnalysisInput = z.infer<
  typeof SuggestSkillsFromRepoAnalysisInputSchema
>;

const SuggestSkillsFromRepoAnalysisOutputSchema = z.object({
  suggestedSkills: z
    .array(z.string())
    .describe('An array of suggested skills based on the repository analysis.'),
});

export type SuggestSkillsFromRepoAnalysisOutput = z.infer<
  typeof SuggestSkillsFromRepoAnalysisOutputSchema
>;

export async function suggestSkillsFromRepoAnalysis(
  input: SuggestSkillsFromRepoAnalysisInput
): Promise<SuggestSkillsFromRepoAnalysisOutput> {
  return suggestSkillsFromRepoAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSkillsFromRepoAnalysisPrompt',
  input: {
    schema: SuggestSkillsFromRepoAnalysisInputSchema,
  },
  output: {
    schema: SuggestSkillsFromRepoAnalysisOutputSchema,
  },
  prompt: `You are an expert in identifying key skills based on a user's GitHub repositories.

  Given the following repository names and the languages used in those repositories, suggest the most relevant skills that the user should showcase.

  Repository Names: {{repoNames}}
  Languages Used: {{repoLanguages}}

  Please provide a list of skills that accurately reflect the user's expertise based on their projects.
  The skills should be technically accurate and relevant to the languages and projects listed.
  Make sure not to include frameworks or libraries as a skill, only include the languages.
  Return the skills as a list of strings.
  `,
});

const suggestSkillsFromRepoAnalysisFlow = ai.defineFlow(
  {
    name: 'suggestSkillsFromRepoAnalysisFlow',
    inputSchema: SuggestSkillsFromRepoAnalysisInputSchema,
    outputSchema: SuggestSkillsFromRepoAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
