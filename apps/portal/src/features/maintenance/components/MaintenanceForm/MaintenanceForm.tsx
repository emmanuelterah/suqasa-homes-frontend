'use client';

import { MAINTENANCE_PRIORITIES, type MaintenancePriority } from '@suqasa/types';
import { Alert, Button, FormGrid, SelectField, TextAreaField, TextField } from '@suqasa/ui';
import { toOptions } from '@suqasa/utils';

import { useSession } from '@/features/auth/session';
import { useResource } from '@/hooks/useResource';
import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';

/** A property the user can report an issue for. */
interface PropertyChoice {
  value: string;
  label: string;
}

/** Properties a tenant currently leases. */
const loadTenantChoices = (): Promise<PropertyChoice[]> =>
  api.leases
    .list({ limit: 100 })
    .then((page) =>
      page.items
        .filter((lease) => lease.status === 'active')
        .map((lease) => ({ value: lease.property.id, label: lease.property.title })),
    );

/** Properties a landlord or admin manages. */
const loadManagerChoices = (): Promise<PropertyChoice[]> =>
  api.properties
    .listManaged({ limit: 100 })
    .then((page) => page.items.map((item) => ({ value: item.id, label: item.title })));

/** Props for {@link MaintenanceForm}. */
export interface MaintenanceFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

/**
 * Form to report a maintenance issue on a leased or managed property.
 * @param props Callbacks for success and cancel.
 * @returns The form.
 */
export function MaintenanceForm({ onCreated, onCancel }: MaintenanceFormProps) {
  const { hasRole } = useSession();
  const choices = useResource(hasRole('tenant') ? loadTenantChoices : loadManagerChoices);
  const { pending, error, run } = useSubmit();
  const options = choices.data ?? [];

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.maintenance.create({
        property_id: required(values, 'property_id'),
        title: required(values, 'title'),
        description: required(values, 'description'),
        priority: required(values, 'priority') as MaintenancePriority,
      });
      onCreated();
    });
  };

  return (
    <FormGrid
      ariaLabel="Report an issue"
      onSubmit={submit}
      actions={
        <>
          <Button type="submit" loading={pending} disabled={options.length === 0}>
            Submit request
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
        placeholder={options.length ? 'Choose a property' : 'No eligible properties'}
        options={options}
        required
      />
      <TextField label="Issue" name="title" minLength={3} maxLength={120} required />
      <SelectField
        label="Priority"
        name="priority"
        defaultValue="medium"
        options={toOptions(MAINTENANCE_PRIORITIES)}
      />
      <div className="span-full">
        <TextAreaField
          label="Description"
          name="description"
          minLength={10}
          maxLength={4000}
          required
        />
      </div>
      {error ? (
        <div className="span-full">
          <Alert tone="error">{error}</Alert>
        </div>
      ) : null}
    </FormGrid>
  );
}
