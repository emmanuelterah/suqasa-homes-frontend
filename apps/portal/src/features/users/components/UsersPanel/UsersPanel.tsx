'use client';

import type { UserAdminView } from '@suqasa/types';
import { Alert, Button, Card, DataTable, StatusBadge, type Column } from '@suqasa/ui';
import { formatDate, humanise } from '@suqasa/utils';

import { useSession } from '@/features/auth/session';
import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';

/** Load all accounts. */
const loadUsers = () => api.users.list({ limit: 100 });

/**
 * Account administration for admins: review and enable or disable accounts.
 * @returns The panel.
 */
export function UsersPanel() {
  const { user: currentUser } = useSession();
  const users = useResource(loadUsers);
  const { pending, error, run } = useSubmit();

  const toggle = (account: UserAdminView) => {
    void run(async () => {
      await api.users.setActive(account.id, !account.is_active);
      users.reload();
    });
  };

  const columns: Column<UserAdminView>[] = [
    { key: 'username', header: 'Username', render: (row) => row.username },
    { key: 'email', header: 'Email', render: (row) => row.email },
    { key: 'role', header: 'Role', render: (row) => humanise(row.role) },
    { key: 'joined', header: 'Joined', render: (row) => formatDate(row.created_at) },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <StatusBadge status={row.is_active ? 'active' : 'inactive'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (row) =>
        row.id === currentUser.id ? null : (
          <Button variant="ghost" disabled={pending} onClick={() => toggle(row)}>
            {row.is_active ? 'Disable' : 'Enable'}
          </Button>
        ),
    },
  ];

  return (
    <>
      <PageHeader title="Users" description="Every account on the platform." />
      {error ? <Alert tone="error">{error}</Alert> : null}
      <Card>
        <ResourceView resource={users} emptyTitle="No users found">
          {(items) => (
            <DataTable caption="Users" columns={columns} rows={items} rowKey={(row) => row.id} />
          )}
        </ResourceView>
      </Card>
    </>
  );
}
