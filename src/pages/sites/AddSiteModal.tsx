import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';
import { Dropdown } from '../../components/Dropdown';
import { ConfigType, Site, mockCredentials } from '../../mock/mockData';

interface AddSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (site: Site) => void;
  configTypes: ConfigType[];
}

export function AddSiteModal({ isOpen, onClose, onAdd, configTypes }: AddSiteModalProps) {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    configType: '',
    info: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [componentData, setComponentData] = useState<Record<string, { address: string; credential: string }>>({});

  const validateId = (id: string) => {
    if (!id) return 'ID is required';
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) return 'ID can only contain letters, numbers, dashes, and underscores';
    return '';
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    const idError = validateId(formData.id);
    if (idError) newErrors.id = idError;
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.configType) newErrors.configType = 'Config Type is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const selectedConfigType = configTypes.find((ct) => ct.name === formData.configType);
    const components = selectedConfigType?.components.map((comp) => ({
      ...comp,
      address: componentData[comp.name]?.address || '',
      status: 'inactive' as const,
    })) || [];

    const newSite: Site = {
      id: formData.id,
      name: formData.name,
      configType: formData.configType,
      info: formData.info,
      components,
    };

    onAdd(newSite);
    setFormData({ id: '', name: '', configType: '', info: '' });
    setComponentData({});
    setErrors({});
  };

  const selectedConfigType = configTypes.find((ct) => ct.name === formData.configType);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Site"
      size="large"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Add Site
          </Button>
        </>
      }
    >
      <div>
        <div className="form-group">
          <label htmlFor="site-id">ID *</label>
          <input
            id="site-id"
            type="text"
            value={formData.id}
            onChange={(e) => {
              setFormData({ ...formData, id: e.target.value });
              setErrors({ ...errors, id: '' });
            }}
            onBlur={() => {
              const error = validateId(formData.id);
              if (error) setErrors({ ...errors, id: error });
            }}
          />
          {errors.id && <div className="error-text">{errors.id}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="site-name">Name *</label>
          <input
            id="site-name"
            type="text"
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              setErrors({ ...errors, name: '' });
            }}
          />
          {errors.name && <div className="error-text">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="config-type">Config Type *</label>
          <Dropdown
            options={configTypes.map((ct) => ({ value: ct.name, label: ct.name }))}
            value={formData.configType}
            onChange={(value) => {
              setFormData({ ...formData, configType: value });
              setErrors({ ...errors, configType: '' });
              setComponentData({});
            }}
            placeholder="Select Config Type"
          />
          {errors.configType && <div className="error-text">{errors.configType}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="site-info">Info</label>
          <textarea
            id="site-info"
            value={formData.info}
            onChange={(e) => setFormData({ ...formData, info: e.target.value })}
            rows={3}
          />
        </div>

        {selectedConfigType && (
          <div style={{ marginTop: '24px' }}>
            <h4 style={{ marginBottom: '16px' }}>Components</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {selectedConfigType.components.map((component) => (
                <div key={component.name} className="card" style={{ padding: '16px' }}>
                  <h5 style={{ marginBottom: '12px' }}>{component.name}</h5>
                  <div className="form-group">
                    <label>Address</label>
                    <input
                      type="text"
                      value={componentData[component.name]?.address || ''}
                      onChange={(e) =>
                        setComponentData({
                          ...componentData,
                          [component.name]: {
                            ...componentData[component.name],
                            address: e.target.value,
                          },
                        })
                      }
                      placeholder="e.g., 192.168.1.10"
                    />
                  </div>
                  <div className="form-group">
                    <label>Credentials</label>
                    <Dropdown
                      options={mockCredentials.map((c) => ({ value: c.id, label: c.name }))}
                      value={componentData[component.name]?.credential || ''}
                      onChange={(value) =>
                        setComponentData({
                          ...componentData,
                          [component.name]: {
                            ...componentData[component.name],
                            credential: value,
                          },
                        })
                      }
                      placeholder="Select Credentials"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
