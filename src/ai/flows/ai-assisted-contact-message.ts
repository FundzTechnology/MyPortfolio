'use server';
/**
 * @fileOverview An AI assistant flow to help potential clients draft initial inquiry messages.
 *
 * - aiAssistedContactMessage - A function that generates a suggested message template based on user interest.
 * - AiAssistedContactMessageInput - The input type for the aiAssistedContactMessage function.
 * - AiAssistedContactMessageOutput - The return type for the aiAssistedContactMessage function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAssistedContactMessageInputSchema = z.object({
  interest: z
    .string()
    .describe(
      "A description of the user's interest, such as a specific project type (e.g., 'trading dashboard') or service (e.g., 'Telegram bot for whale alerts')."
    ),
});
export type AiAssistedContactMessageInput = z.infer<
  typeof AiAssistedContactMessageInputSchema
>;

const AiAssistedContactMessageOutputSchema = z.object({
  suggestedMessage: z
    .string()
    .describe('A polite and professional suggested message template for the client to send.'),
});
export type AiAssistedContactMessageOutput = z.infer<
  typeof AiAssistedContactMessageOutputSchema
>;

export async function aiAssistedContactMessage(
  input: AiAssistedContactMessageInput
): Promise<AiAssistedContactMessageOutput> {
  return aiAssistedContactMessageFlow(input);
}

const generateMessagePrompt = ai.definePrompt({
  name: 'generateMessagePrompt',
  input: { schema: AiAssistedContactMessageInputSchema },
  output: { schema: AiAssistedContactMessageOutputSchema },
  prompt: `You are an AI assistant helping a potential client draft an initial inquiry message for Emmanuel Fundz, a developer specializing in trading dashboards, crypto tools, and Web3 MVPs.

The client is interested in: '{{{interest}}}'.

Please generate a professional, concise, and engaging email or Telegram message template (formatted for easy copy-pasting) that the client can send to Emmanuel. The message should clearly state the client's interest based on the provided 'interest' and encourage a follow-up discussion. Include placeholders like '[Your Name]', '[Your Company/Project Name]', and '[Briefly describe your specific needs or idea here]' where appropriate for the client to fill in.

Ensure the tone is professional and respectful of Emmanuel's time.

Example of a good message:
Subject: Inquiry about Trading Dashboard Development

Hi Emmanuel,

My name is [Your Name] from [Your Company/Project Name].

I came across your portfolio and was particularly impressed by your expertise in building trading dashboards. I'm looking to develop a custom solution for [Briefly describe your specific needs or idea here].

I'd love to learn more about how you can help. Please let me know your availability for a brief chat.

Best regards,
[Your Name]`,
});

const aiAssistedContactMessageFlow = ai.defineFlow(
  {
    name: 'aiAssistedContactMessageFlow',
    inputSchema: AiAssistedContactMessageInputSchema,
    outputSchema: AiAssistedContactMessageOutputSchema,
  },
  async (input) => {
    const { output } = await generateMessagePrompt(input);
    return output!;
  }
);
