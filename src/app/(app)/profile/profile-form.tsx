'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateProfile, FormState } from './actions';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const initialState: FormState = {
  message: null,
  errors: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Updating...' : 'Update Profile'}
    </Button>
  );
}

export function ProfileForm() {
  const { user } = useUser();
  const [state, formAction] = useActionState(updateProfile, initialState);
  const { toast } = useToast();
  const router = useRouter();

  const [firstName, lastName] = user?.displayName?.split(' ') || ['', ''];

  useEffect(() => {
    if (state.message) {
      if (state.errors) {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Success',
          description: state.message,
        });
      }
    }
  }, [state, toast]);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" name="firstName" defaultValue={firstName} />
          {state.errors?.firstName && (
            <p className="text-sm font-medium text-destructive">
              {state.errors.firstName[0]}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" name="lastName" defaultValue={lastName} />
           {state.errors?.lastName && (
            <p className="text-sm font-medium text-destructive">
              {state.errors.lastName[0]}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" defaultValue={user?.email ?? ''} disabled />
      </div>

      <SubmitButton />
    </form>
  );
}
