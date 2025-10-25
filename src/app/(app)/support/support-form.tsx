"use client";

import { useFormState, useFormStatus } from "react-dom";
import { handleTicketSubmission, FormState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle, Route } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const initialState: FormState = {
  department: null,
  reason: null,
  message: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Routing..." : "Submit Ticket"}
    </Button>
  );
}

export function SupportForm() {
  const [state, formAction] = useFormState(handleTicketSubmission, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.errors) {
        toast({
            title: "Error",
            description: state.message,
            variant: "destructive"
        })
    }
  }, [state, toast])

  return (
    <div>
      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Ticket Title</Label>
          <Input id="title" name="title" placeholder="e.g., Cannot access my account" />
          {state.errors?.title && (
            <p className="text-sm font-medium text-destructive">{state.errors.title[0]}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            name="description"
            placeholder="Please provide a detailed description of the issue you are facing."
            className="min-h-[120px]"
          />
          {state.errors?.description && (
            <p className="text-sm font-medium text-destructive">{state.errors.description[0]}</p>
          )}
        </div>
        <SubmitButton />
      </form>

      {state.department && (
        <Alert className="mt-6 bg-primary/10 border-primary/50">
          <CheckCircle className="h-4 w-4 text-primary" />
          <AlertTitle className="text-primary">Ticket Routed!</AlertTitle>
          <AlertDescription className="text-foreground">
            <p className="font-semibold">
              Department: {state.department}
            </p>
            <p><span className="font-semibold">Reason:</span> {state.reason}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
