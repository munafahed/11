'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateDescriptionInputSchema = z.object({
  description: z.string().describe('The app or page description to validate'),
  type: z.enum(['app', 'page']).describe('Whether this is an app description or a custom page description'),
});

export type ValidateDescriptionInput = z.infer<typeof ValidateDescriptionInputSchema>;

const ValidateDescriptionOutputSchema = z.object({
  accepted: z.boolean().describe('Whether the description is detailed enough'),
  reason: z.string().describe('Explanation for acceptance or rejection'),
  suggestions: z.array(z.string()).optional().describe('Specific suggestions if rejected'),
});

export type ValidateDescriptionOutput = z.infer<typeof ValidateDescriptionOutputSchema>;

const validateDescriptionPrompt = ai.definePrompt({
  name: 'validateDescriptionPrompt',
  input: {schema: ValidateDescriptionInputSchema},
  output: {schema: ValidateDescriptionOutputSchema},
  prompt: `You are a validation expert for app and page descriptions. Your job is to determine if a description is detailed enough to generate quality code.

**Description to validate:**
"{{{description}}}"

**Type:** {{{type}}}

**Validation Criteria:**

For APP descriptions, accept if it includes:
- Clear app purpose or functionality
- At least 2-3 key features or pages mentioned
- Some indication of target users or use case
- Minimum 20 words

For PAGE descriptions, accept if it includes:
- Clear page purpose (what the page does)
- Main UI elements or sections mentioned
- User interactions or functionality
- Minimum 15 words

**Reject if:**
- Too vague (e.g., "a nice app", "a page", "something cool")
- Too short (less than minimum words)
- No clear functionality described
- Only mentions design aspects without purpose
- Generic templates without specific details

**Your Response:**
- If ACCEPTED: Set accepted=true, provide encouraging reason
- If REJECTED: Set accepted=false, provide helpful reason like "Please describe your {{{type}}} in more detail. Include what it does, who it's for, and the main features or sections."
- Include 2-3 specific suggestions for improvement if rejected

Be friendly but ensure quality descriptions for better code generation.`,
});

export async function validateDescription(input: ValidateDescriptionInput): Promise<ValidateDescriptionOutput> {
  return validateDescriptionFlow(input);
}

const validateDescriptionFlow = ai.defineFlow(
  {
    name: 'validateDescriptionFlow',
    inputSchema: ValidateDescriptionInputSchema,
    outputSchema: ValidateDescriptionOutputSchema,
  },
  async input => {
    try {
      const {output} = await validateDescriptionPrompt(input);
      
      if (!output) {
        const minWords = input.type === 'app' ? 20 : 15;
        const wordCount = input.description.trim().split(/\s+/).length;
        return {
          accepted: wordCount >= minWords,
          reason: wordCount >= minWords 
            ? 'Description seems adequate.' 
            : `Please describe your ${input.type} in more detail. Minimum ${minWords} words required.`,
          suggestions: wordCount < minWords 
            ? [
                `Add more details about the ${input.type}'s purpose`,
                'Describe the main features or sections',
                'Explain who will use it and why'
              ] 
            : undefined
        };
      }
      
      return output;
    } catch (error) {
      console.error('Validation error:', error);
      const minWords = input.type === 'app' ? 20 : 15;
      const wordCount = input.description.trim().split(/\s+/).length;
      return {
        accepted: wordCount >= minWords,
        reason: wordCount >= minWords 
          ? 'Description seems adequate.' 
          : `Please describe your ${input.type} in more detail. Minimum ${minWords} words required.`,
        suggestions: wordCount < minWords 
          ? [
              `Add more details about the ${input.type}'s purpose`,
              'Describe the main features or sections',
              'Explain who will use it and why'
            ] 
          : undefined
      };
    }
  }
);
