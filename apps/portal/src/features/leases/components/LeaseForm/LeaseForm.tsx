'use client';

import type { PropertySummary } from '@suqasa/types';
import { Alert, Button, FormGrid, SelectField, TextField } from '@suqasa/ui';
import { formatKsh } from '@suqasa/utils';

import { useResource } from '@/hooks/useResource';
import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, optional, required } from '@/lib/form-values';

/** Load properties that can take a new lease. */
const loadProperties = () => api.properties.listManaged({ limit: 100 });

/**
 * Build a select option for an available property.
 * @param listing The property.
 * @returns The option.
 */
function propertyOption(listing: PropertySummary) {
  return { value: listing.id, label: `${listing.title} – ${formatKsh(listing.monthly_rent)}` };
}

/** Props for {@link LeaseForm}. */
export interface LeaseFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

/**
 * Form for landlords to open a lease on one of their available properties.
 * @param props Callbacks for success and cancel.
 * @returns The form.
 */
export function LeaseForm({ onCreated, onCancel }: LeaseFormProps) {
  const properties = useResource(loadProperties);
  const { pending, error, run } = useSubmit();
  const available = (properties.data?.items ?? []).filter((item) => item.status === 'available');

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.leases.create({
        property_id: required(values, 'property_id'),
        tenant_id: required(values, 'tenant_id'),
        start_date: required(values, 'start_date'),
        end_date: required(values, 'end_date'),
        monthly_rent: required(values, 'monthly_rent'),
        deposit: optional(values, 'deposit') ?? '0',
      });
      onCreated();
    });
  };

  return (
    <FormGrid
      ariaLabel="New lease"
      onSubmit={submit}
      actions={
        <>
          <Button type="submit" loading={pending} disabled={available.length === 0}>
            Create lease
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </>
      }
    >
      <SelectField
        label="Property"
        name="property_id"
        placeholder={available.length ? 'Choose a property' : 'No available properties'}
        options={available.map(propertyOption)}
        required
      />
      <TextField
        label="Tenant ID"
        name="tenant_id"
        pattern="[0-9a-fA-F-]{36}"
        hint="Shown on the tenant's dashboard overview"
        required
      />
      <TextField label="Start date" name="start_date" type="date" required />
      <TextField label="End date" name="end_date" type="date" required />
      <TextField label="Monthly rent (Ksh)" name="monthly_rent" type="number" min={1} required />
      <TextField label="Deposit (Ksh)" name="deposit" type="number" min={0} />
      {error ? (
        <div className="span-full">
          <Alert tone="error">{error}</Alert>
        </div>
      ) : null}
    </FormGrid>
  );
}
