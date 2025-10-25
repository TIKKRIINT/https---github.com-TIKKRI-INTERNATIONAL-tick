'use server';

/**
 * @fileOverview This file defines a Genkit flow to automatically route support tickets to the appropriate department using AI.
 *
 * - routeSupportTicket - A function that routes the support ticket.
 * - RouteSupportTicketInput - The input type for the routeSupportTicket function.
 * - RouteSupportTicketOutput - The return type for the routeSupportTicket function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RouteSupportTicketInputSchema = z.object({
  ticketTitle: z.string().describe('The title of the support ticket.'),
  ticketDescription: z.string().describe('The detailed description of the support ticket.'),
});
export type RouteSupportTicketInput = z.infer<typeof RouteSupportTicketInputSchema>;

const RouteSupportTicketOutputSchema = z.object({
  department: z.string().describe('The department to which the ticket should be routed (e.g., Sales, Technical Support, Billing).'),
  reason: z.string().describe('The reasoning behind the department selection.'),
});
export type RouteSupportTicketOutput = z.infer<typeof RouteSupportTicketOutputSchema>;

export async function routeSupportTicket(input: RouteSupportTicketInput): Promise<RouteSupportTicketOutput> {
  return routeSupportTicketFlow(input);
}

const prompt = ai.definePrompt({
  name: 'routeSupportTicketPrompt',
  input: {schema: RouteSupportTicketInputSchema},
  output: {schema: RouteSupportTicketOutputSchema},
  prompt: `You are an AI assistant responsible for routing support tickets to the appropriate department.

  Analyze the ticket title and description to determine the most suitable department for handling the request.

  Departments include: Sales, Technical Support, Billing, and E-commerce Support.

  Provide a brief reason for your department selection.

  Ticket Title: {{{ticketTitle}}}
  Ticket Description: {{{ticketDescription}}}
  `,
});

const routeSupportTicketFlow = ai.defineFlow(
  {
    name: 'routeSupportTicketFlow',
    inputSchema: RouteSupportTicketInputSchema,
    outputSchema: RouteSupportTicketOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
