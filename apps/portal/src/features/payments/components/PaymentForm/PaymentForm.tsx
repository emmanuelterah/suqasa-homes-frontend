'use client';

import { PAYMENT_METHODS, type Lease, type PaymentMethod } from '@suqasa/types';
import { Alert, Button, FormGrid, SelectField, TextField } from '@suqasa/ui';
import { toOptions } from '@suqasa/utils';

import { useResource } from '@/hooks/useResource';
import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';

/** Load leases that payments can be recorded against. */
const loadLeases = () => api.leases.list({ limit: 100 });

/**
 * Build a select option for a lease.
 * @param lease The lease.
 * @returns The option.
 */
function leaseOption(lease: Lease) {
  return { value: lease.id, label: `${lease.property.title} – ${lease.tenant.username}` };
}

/** Props for {@link PaymentForm}. */
export interface PaymentFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

/**
 * Form for landlords to record a rent payment.
 * @param props Callbacks for success and cancel.
 * @returns The form.
 */
export function PaymentForm({ onCreated, onCancel }: PaymentFormProps) {
  const leases = useResource(loadLeases);
  const { pending, error, run } = useSubmit();
  const active = (leases.data?.items ?? []).filter((lease) => lease.status === 'active');

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.payments.record({
        lease_id: required(values, 'lease_id'),
        amount: required(values, 'amount'),
        method: required(values, 'method') as PaymentMethod,
        reference: required(values, 'reference'),
        period_label: required(values, 'period_label'),
        paid_at: new Date(required(values, 'paid_at')).toISOString(),
      });
      onCreated();
    });
  };

  return (
    <FormGrid
      ariaLabel="Record payment"
      onSubmit={submit}
      actions={
        <>
          <Button type="submit" loading={pending} disabled={active.length === 0}>
            Record payment
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </>
      }
    >
      <SelectField
        label="Lease"
        name="lease_id"
        placeholder={active.length ? 'Choose a lease' : 'No active leases'}
        options={active.map(leaseOption)}
        required
      />
      <TextField label="Amount (Ksh)" name="amount" type="number" min={1} required />
      <SelectField label="Method" name="method" options={toOptions(PAYMENT_METHODS)} required />
      <TextField
        label="Reference"
        name="reference"
        pattern="[A-Za-z0-9_\-]{4,64}"
        hint="M-Pesa code or bank reference"
        required
      />
      <TextField
        label="Period"
        name="period_label"
        placeholder="January 2026"
        minLength={3}
        maxLength={40}
        required
      />
      <TextField label="Paid on" name="paid_at" type="datetime-local" required />
      {error ? (
        <div className="span-full">
          <Alert tone="error">{error}</Alert>
        </div>
      ) : null}
    </FormGrid>
  );
}
