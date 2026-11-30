'use client';

import { Alert, Button, FormGrid, TextField } from '@suqasa/ui';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, optional, required } from '@/lib/form-values';

/** Props for {@link StaffForm}. */
export interface StaffFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

/**
 * Form to register a technician.
 * @param props Callbacks for success and cancel.
 * @returns The form.
 */
export function StaffForm({ onCreated, onCancel }: StaffFormProps) {
  const { pending, error, run } = useSubmit();

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.staff.create({
        full_name: required(values, 'full_name'),
        trade: required(values, 'trade'),
        phone: required(values, 'phone'),
        email: optional(values, 'email'),
      });
      onCreated();
    });
  };

  return (
    <FormGrid
      ariaLabel="New staff member"
      onSubmit={submit}
      actions={
        <>
          <Button type="submit" loading={pending}>
            Add staff member
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </>
      }
    >
      <TextField label="Full name" name="full_name" minLength={2} maxLength={120} required />
      <TextField
        label="Trade"
        name="trade"
        placeholder="Plumber"
        minLength={2}
        maxLength={80}
        required
      />
      <TextField
        label="Phone"
        name="phone"
        type="tel"
        pattern="\+[1-9][0-9]{7,14}"
        placeholder="+254712345678"
        required
      />
      <TextField label="Email" name="email" type="email" />
      {error ? (
        <div className="span-full">
          <Alert tone="error">{error}</Alert>
        </div>
      ) : null}
    </FormGrid>
  );
}
