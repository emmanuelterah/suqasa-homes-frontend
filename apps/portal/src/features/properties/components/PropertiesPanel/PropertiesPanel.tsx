'use client';

import { Button, Card } from '@suqasa/ui';
import { useState } from 'react';

import { PageHeader } from '@/features/dashboard/components/PageHeader';
import { ResourceView } from '@/features/dashboard/components/ResourceView';
import { useResource } from '@/hooks/useResource';
import { api } from '@/lib/api-client';

import { PropertyForm } from '../PropertyForm';
import { PropertyTable } from '../PropertyTable';

/** Load the properties the user manages. */
const loadProperties = () => api.properties.listManaged({ limit: 100 });

/**
 * Landlord property management: list, create, publish and delete.
 * @returns The panel.
 */
export function PropertiesPanel() {
  const [creating, setCreating] = useState(false);
  const properties = useResource(loadProperties);
  return (
    <>
      <PageHeader
        title="Properties"
        description="Listings you manage, including unlisted ones."
        actions={creating ? null : <Button onClick={() => setCreating(true)}>Add property</Button>}
      />
      {creating ? (
        <Card title="New property">
          <PropertyForm
            onCancel={() => setCreating(false)}
            onCreated={() => {
              setCreating(false);
              properties.reload();
            }}
          />
        </Card>
      ) : null}
      <Card>
        <ResourceView
          resource={properties}
          emptyTitle="No properties yet"
          emptyHint="Add your first property to start leasing."
        >
          {(items) => <PropertyTable properties={items} onChanged={properties.reload} />}
        </ResourceView>
      </Card>
    </>
  );
}
