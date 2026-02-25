import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';
import { ChevronDown, ChevronRight, Edit, Trash2, Settings } from 'lucide-react';
import { mockSites, mockConfigTypes, Site } from '../mock/mockData';
import { AddSiteModal } from './sites/AddSiteModal';
import { EditSiteModal } from './sites/EditSiteModal';
import { SetupWizardModal } from './sites/SetupWizardModal';
import { DeleteConfirmModal } from './sites/DeleteConfirmModal';
import { Dropdown } from '../components/Dropdown';

export function Sites() {
  const [sites, setSites] = useState<Site[]>(mockSites);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSite, setEditingSite] = useState<Site | null>(null);
  const [setupSite, setSetupSite] = useState<Site | null>(null);
  const [deletingSite, setDeletingSite] = useState<Site | null>(null);

  const toggleRow = (id: string) => {
    setExpandedRows((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleAddSite = (site: Site) => {
    setSites((prev) => [...prev, site]);
    setIsAddModalOpen(false);
  };

  const handleEditSite = (updatedSite: Site) => {
    setSites((prev) =>
      prev.map((site) => (site.id === updatedSite.id ? updatedSite : site))
    );
    setEditingSite(null);
  };

  const handleDeleteSite = (siteId: string) => {
    setSites((prev) => prev.filter((site) => site.id !== siteId));
    setDeletingSite(null);
  };

  const handleVersionChange = (siteId: string, componentName: string, version: string) => {
    setSites((prev) =>
      prev.map((site) => {
        if (site.id === siteId) {
          return {
            ...site,
            components: site.components.map((comp) =>
              comp.name === componentName ? { ...comp, selectedVersion: version } : comp
            ),
          };
        }
        return site;
      })
    );
  };

  const columns = [
    {
      header: '',
      accessor: 'expand',
      render: (_: any, row: Site) => (
        <button
          onClick={() => toggleRow(row.id)}
          className="button button-ghost button-small"
          aria-label={expandedRows.has(row.id) ? 'Collapse row' : 'Expand row'}
        >
          {expandedRows.has(row.id) ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>
      ),
    },
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Config Type', accessor: 'configType' },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (_: any, row: Site) => (
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            variant="secondary"
            size="small"
            onClick={() => setEditingSite(row)}
          >
            <Edit size={14} />
            Edit
          </Button>
          <Button
            variant="danger"
            size="small"
            onClick={() => setDeletingSite(row)}
          >
            <Trash2 size={14} />
            Delete
          </Button>
          <Button
            variant="primary"
            size="small"
            onClick={() => setSetupSite(row)}
          >
            <Settings size={14} />
            Set Up
          </Button>
        </div>
      ),
    },
  ];

  const renderExpandedRow = (site: Site) => {
    return (
      <div style={{ padding: '16px', backgroundColor: 'var(--bg-secondary)' }}>
        <h4 style={{ marginBottom: '16px', color: 'var(--text-primary)' }}>Components</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {site.components.map((component) => (
            <div
              key={component.name}
              className="card"
              style={{ padding: '16px' }}
            >
              <div style={{ marginBottom: '12px' }}>
                <h5 style={{ marginBottom: '4px', fontWeight: 600 }}>{component.name}</h5>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  {component.address}
                </p>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <Badge variant={component.status === 'active' ? 'success' : component.status === 'pending' ? 'warning' : 'default'}>
                  {component.status}
                </Badge>
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', marginBottom: '4px' }}>Version</label>
                <Dropdown
                  options={['1.0.0', '1.1.0', '2.0.0'].map((v) => ({ value: v, label: v }))}
                  value={component.selectedVersion || '1.0.0'}
                  onChange={(version) => handleVersionChange(site.id, component.name, version)}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Layout
      title="Sites"
      actions={
        <Button onClick={() => setIsAddModalOpen(true)}>
          Add Site
        </Button>
      }
    >
      <Table
        columns={columns}
        data={sites}
        expandedRows={expandedRows}
        onRowToggle={toggleRow}
        renderExpandedRow={renderExpandedRow}
        getRowId={(row) => row.id}
      />

      <AddSiteModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddSite}
        configTypes={mockConfigTypes}
      />

      {editingSite && (
        <EditSiteModal
          isOpen={true}
          onClose={() => setEditingSite(null)}
          onSave={handleEditSite}
          site={editingSite}
          configTypes={mockConfigTypes}
        />
      )}

      {setupSite && (
        <SetupWizardModal
          isOpen={true}
          onClose={() => setSetupSite(null)}
          site={setupSite}
        />
      )}

      {deletingSite && (
        <DeleteConfirmModal
          isOpen={true}
          onClose={() => setDeletingSite(null)}
          onConfirm={() => handleDeleteSite(deletingSite.id)}
          siteName={deletingSite.name}
        />
      )}
    </Layout>
  );
}
