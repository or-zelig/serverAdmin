import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';
import { Dropdown } from '../../components/Dropdown';
import { ConfigType, Site } from '../../mock/mockData';

interface EditSiteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (site: Site) => void;
  site: Site;
  configTypes: ConfigType[];
}

export function EditSiteModal({ isOpen, onClose, onSave, site, configTypes }: EditSiteModalProps) {
  const [formData, setFormData] = useState({
    id: site.id,
    name: site.name,
    configType: site.configType,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

    onSave({
      ...site,
      id: formData.id,
      name: formData.name,
      configType: formData.configType,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Site"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Save Changes
          </Button>
        </>
      }
    >
      <div>
        <div className="form-group">
          <label htmlFor="edit-site-id">ID *</label>
          <input
            id="edit-site-id"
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
          <label htmlFor="edit-site-name">Name *</label>
          <input
            id="edit-site-name"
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
          <label htmlFor="edit-config-type">Config Type *</label>
          <Dropdown
            options={configTypes.map((ct) => ({ value: ct.name, label: ct.name }))}
            value={formData.configType}
            onChange={(value) => {
              setFormData({ ...formData, configType: value });
              setErrors({ ...errors, configType: '' });
            }}
            placeholder="Select Config Type"
          />
          {errors.configType && <div className="error-text">{errors.configType}</div>}
        </div>
      </div>
    </Modal>
  );
}
