import { useState, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { Table } from '../components/Table';
import { Badge } from '../components/Badge';
import { Dropdown } from '../components/Dropdown';
import { ArrowUpDown } from 'lucide-react';
import { mockMonitoringActions, MonitoringAction } from '../mock/mockData';

export function Monitoring() {
  const [actions, setActions] = useState<MonitoringAction[]>(mockMonitoringActions);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filteredAndSortedActions = useMemo(() => {
    let filtered = actions;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (action) =>
          action.type.toLowerCase().includes(query) ||
          action.user.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((action) => action.status === statusFilter);
    }

    return filtered.sort((a, b) => {
      const dateA = new Date(a.timestamp).getTime();
      const dateB = new Date(b.timestamp).getTime();
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }, [actions, searchQuery, statusFilter, sortOrder]);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const columns = [
    { header: 'Type', accessor: 'type' },
    { header: 'User', accessor: 'user' },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => {
        const variant =
          value === 'success'
            ? 'success'
            : value === 'failed'
            ? 'error'
            : 'warning';
        return <Badge variant={variant}>{value}</Badge>;
      },
    },
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      render: (value: string) => formatTimestamp(value),
    },
  ];

  return (
    <Layout title="Monitoring">
      <div style={{ marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="text"
            placeholder="Search by type or user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div style={{ width: '200px' }}>
          <label>Status Filter</label>
          <Dropdown
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'success', label: 'Success' },
              { value: 'failed', label: 'Failed' },
              { value: 'pending', label: 'Pending' },
            ]}
            value={statusFilter}
            onChange={setStatusFilter}
          />
        </div>
        <button
          className="button button-secondary"
          onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
          style={{ height: '38px' }}
        >
          <ArrowUpDown size={16} />
          {sortOrder === 'asc' ? 'Oldest First' : 'Newest First'}
        </button>
      </div>

      <Table columns={columns} data={filteredAndSortedActions} />

      {filteredAndSortedActions.length === 0 && (
        <div style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
          No actions found matching your filters.
        </div>
      )}
    </Layout>
  );
}
