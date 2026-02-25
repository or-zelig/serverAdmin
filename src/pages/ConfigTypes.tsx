import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Badge } from '../components/Badge';
import { mockConfigTypes, ConfigType } from '../mock/mockData';

export function ConfigTypes() {
  const [selectedConfigType, setSelectedConfigType] = useState<ConfigType | null>(null);

  return (
    <Layout title="Config Types">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {mockConfigTypes.map((configType) => (
          <Card key={configType.name}>
            <div style={{ marginBottom: '16px' }}>
              <h3 style={{ marginBottom: '12px', color: 'var(--text-primary)' }}>
                {configType.name}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                {configType.components.map((component) => (
                  <Badge key={component.name} variant="default">
                    {component.name}
                  </Badge>
                ))}
              </div>
            </div>
            <Button
              variant="secondary"
              size="small"
              onClick={() => setSelectedConfigType(configType)}
            >
              More Info
            </Button>
          </Card>
        ))}
      </div>

      {selectedConfigType && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedConfigType(null)}
          title={selectedConfigType.name}
          size="large"
        >
          <div>
            <h4 style={{ marginBottom: '16px' }}>Component Details</h4>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>CPU</th>
                    <th>System</th>
                    <th>Memory</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedConfigType.components.map((component) => (
                    <tr key={component.name}>
                      <td>{component.name}</td>
                      <td>{component.cpu || '-'}</td>
                      <td>{component.system || '-'}</td>
                      <td>{component.memory || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
