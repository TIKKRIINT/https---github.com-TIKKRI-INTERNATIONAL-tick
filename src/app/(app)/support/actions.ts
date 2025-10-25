"use server";

import { routeSupportTicket } from "@/ai/flows/route-support-tickets";
import { z } from "zod";

const TicketSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters long." }),
  description: z.string().min(20, { message: "Description must be at least 20 characters long." }),
});

export type FormState = {
  department: string | null;
  reason: string | null;
  message: string | null;
  errors: {
    title?: string[];
    description?: string[];
    _form?: string[];
  } | null;
};

export async function handleTicketSubmission(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = TicketSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
  });

  if (!validatedFields.success) {
    return {
      department: null,
      reason: null,
      message: "Validation failed. Please check your input.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await routeSupportTicket({
      ticketTitle: validatedFields.data.title,
      ticketDescription: validatedFields.data.description,
    });

    if (result && result.department) {
      return {
        department: result.department,
        reason: result.reason,
        message: "Ticket has been routed successfully.",
        errors: null,
      };
    } else {
      return {
        ...prevState,
        message: "AI could not determine a department.",
        errors: { _form: ["Failed to route ticket."] },
      };
    }
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      ...prevState,
      message: "An unexpected error occurred.",
      errors: { _form: [errorMessage] },
    };
  }
}
