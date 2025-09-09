'use server';

import {
  suggestSkillsFromRepoAnalysis,
  type SuggestSkillsFromRepoAnalysisInput,
} from '@/ai/flows/suggest-skills-from-repo-analysis';

export async function getSuggestedSkills(
  input: SuggestSkillsFromRepoAnalysisInput
) {
  try {
    const result = await suggestSkillsFromRepoAnalysis(input);
    if (result && result.suggestedSkills) {
      return { success: true, skills: result.suggestedSkills };
    }
    return { success: false, error: 'The AI model failed to return skills. Please try again.' };
  } catch (error) {
    console.error('Error getting suggested skills:', error);
    return {
      success: false,
      error: 'An error occurred while generating skills. Please try again later.',
    };
  }
}
