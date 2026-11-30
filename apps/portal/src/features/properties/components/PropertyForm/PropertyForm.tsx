'use client';

import { PROPERTY_TYPES, type PropertyCreate, type PropertyType } from '@suqasa/types';
import { Alert, Button, FormGrid, SelectField, TextAreaField, TextField } from '@suqasa/ui';
import { toOptions } from '@suqasa/utils';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, optional, required } from '@/lib/form-values';

/** Props for {@link PropertyForm}. */
export interface PropertyFormProps {
  onCreated: () => void;
  onCancel: () => void;
}

/**
 * Convert form values into a listing payload.
 * @param values Trimmed form values.
 * @returns The create request.
 */
function toPayload(values: Record<string, string>): PropertyCreate {
  const imageUrl = optional(values, 'image_url');
  return {
    title: required(values, 'title'),
    description: required(values, 'description'),
    property_type: required(values, 'property_type') as PropertyType,
    bedrooms: Number(required(values, 'bedrooms')),
    bathrooms: Number(required(values, 'bathrooms')),
    size_sqm: Number(required(values, 'size_sqm')),
    monthly_rent: required(values, 'monthly_rent'),
    address_line: required(values, 'address_line'),
    city: required(values, 'city'),
    latitude: optional(values, 'latitude') ?? null,
    longitude: optional(values, 'longitude') ?? null,
    image_urls: imageUrl ? [imageUrl] : [],
  };
}

/**
 * Form for landlords to list a new property.
 * @param props Callbacks for success and cancel.
 * @returns The form.
 */
export function PropertyForm({ onCreated, onCancel }: PropertyFormProps) {
  const { pending, error, run } = useSubmit();
  const submit = (form: HTMLFormElement) => {
    const payload = toPayload(formValues(form));
    void run(async () => {
      await api.properties.create(payload);
      onCreated();
    });
  };
  return (
    <FormGrid
      ariaLabel="New property"
      onSubmit={submit}
      actions={
        <>
          <Button type="submit" loading={pending}>
            Save property
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </>
      }
    >
      <TextField label="Title" name="title" minLength={3} maxLength={120} required />
      <SelectField label="Type" name="property_type" options={toOptions(PROPERTY_TYPES)} required />
      <TextField label="Monthly rent (Ksh)" name="monthly_rent" type="number" min={1} required />
      <TextField label="Bedrooms" name="bedrooms" type="number" min={0} max={50} required />
      <TextField label="Bathrooms" name="bathrooms" type="number" min={0} max={50} required />
      <TextField label="Size (m²)" name="size_sqm" type="number" min={1} required />
      <TextField label="Address" name="address_line" minLength={3} maxLength={200} required />
      <TextField label="City" name="city" minLength={2} maxLength={100} required />
      <TextField
        label="Latitude"
        name="latitude"
        type="number"
        step="0.000001"
        min={-90}
        max={90}
      />
      <TextField
        label="Longitude"
        name="longitude"
        type="number"
        step="0.000001"
        min={-180}
        max={180}
      />
      <TextField
        label="Image URL"
        name="image_url"
        type="url"
        pattern="https://.*"
        hint="Must start with https://"
      />
      <div className="span-full">
        <TextAreaField
          label="Description"
          name="description"
          minLength={10}
          maxLength={5000}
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
