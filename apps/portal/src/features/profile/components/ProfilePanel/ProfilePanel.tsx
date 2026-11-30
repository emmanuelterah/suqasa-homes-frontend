'use client';

import { Alert, Button, Card, FormGrid, TextAreaField, TextField } from '@suqasa/ui';
import { formatDate, humanise } from '@suqasa/utils';

import { useSession } from '@/features/auth/session';
import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, optional, required } from '@/lib/form-values';

import styles from './ProfilePanel.module.css';

/**
 * The signed-in user's account details and editable profile fields.
 * @returns The panel.
 */
export function ProfilePanel() {
  const { user, refreshUser } = useSession();
  const { pending, error, success, run } = useSubmit();

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.users.updateMe({
        phone: required(values, 'phone'),
        bio: optional(values, 'bio') ?? null,
      });
      await refreshUser();
      return 'Profile updated';
    });
  };

  const details = [
    { label: 'Username', value: user.username },
    { label: 'Email', value: user.email },
    { label: 'Role', value: humanise(user.role) },
    { label: 'Member since', value: formatDate(user.created_at) },
    { label: 'Account ID', value: user.id },
  ];

  return (
    <>
      <PageHeader title="Profile" description="Your account details." />
      <Card title="Account">
        <dl className={styles.details}>
          {details.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card title="Edit profile">
        <FormGrid
          ariaLabel="Edit profile"
          onSubmit={submit}
          actions={
            <Button type="submit" loading={pending}>
              Save changes
            </Button>
          }
        >
          <TextField
            label="Phone"
            name="phone"
            type="tel"
            pattern="\+[1-9][0-9]{7,14}"
            defaultValue={user.phone}
            required
          />
          <div className="span-full">
            <TextAreaField label="Bio" name="bio" maxLength={1000} defaultValue={user.bio ?? ''} />
          </div>
          {error ? (
            <div className="span-full">
              <Alert tone="error">{error}</Alert>
            </div>
          ) : null}
          {success ? (
            <div className="span-full">
              <Alert tone="success">{success}</Alert>
            </div>
          ) : null}
        </FormGrid>
      </Card>
    </>
  );
}
