import { useState, useEffect } from 'react';
import { Modal } from '../../components/Modal';
import { Button } from '../../components/Button';
import { Stepper } from '../../components/Stepper';
import { Dropdown } from '../../components/Dropdown';
import { MultiSelect } from '../../components/MultiSelect';
import { ProgressBar } from '../../components/ProgressBar';
import { Badge } from '../../components/Badge';
import { Site, mockUnits, mockNetworks, mockVersions } from '../../mock/mockData';

interface SetupWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  site: Site;
}

const steps = [
  { label: 'Overview' },
  { label: 'Site Parameters' },
  { label: 'Configuration' },
  { label: 'Summary' },
  { label: 'Progress' },
];

interface ComponentProgress {
  step: 'downloading' | 'installing' | 'configuring' | 'done';
  progress: number;
}

export function SetupWizardModal({ isOpen, onClose, site }: SetupWizardModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [componentVersions, setComponentVersions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    site.components.forEach((comp) => {
      initial[comp.name] = comp.selectedVersion || '1.0.0';
    });
    return initial;
  });
  const [siteParams, setSiteParams] = useState({
    id: site.id,
    unit: '',
    networks: [] as string[],
  });
  const [config, setConfig] = useState({
    enableSSL: true,
    enableCompression: false,
    logLevel: 'info',
    maxConnections: '100',
    timeout: '30',
    enableBackup: true,
    backupFrequency: 'daily',
    enableMonitoring: true,
    alertEmail: '',
  });
  const [componentProgress, setComponentProgress] = useState<Record<string, ComponentProgress>>({});

  useEffect(() => {
    if (currentStep === 5) {
      const initial: Record<string, ComponentProgress> = {};
      site.components.forEach((comp) => {
        initial[comp.name] = { step: 'downloading', progress: 0 };
      });
      setComponentProgress(initial);

      let componentIndex = 0;
      const components = site.components;

      const progressComponent = () => {
        if (componentIndex >= components.length) return;

        const compName = components[componentIndex].name;
        const steps: Array<ComponentProgress['step']> = ['downloading', 'installing', 'configuring', 'done'];
        let stepIndex = 0;

        const progressStep = () => {
          if (stepIndex >= steps.length) {
            componentIndex++;
            setTimeout(progressComponent, 500);
            return;
          }

          const currentStepName = steps[stepIndex];
          let progress = 0;

          const interval = setInterval(() => {
            progress += 10;
            setComponentProgress((prev) => ({
              ...prev,
              [compName]: { step: currentStepName, progress },
            }));

            if (progress >= 100) {
              clearInterval(interval);
              stepIndex++;
              setTimeout(progressStep, 300);
            }
          }, 200);
        };

        progressStep();
      };

      progressComponent();
    }
  }, [currentStep, site.components]);

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '8px' }}>Site Information</h4>
              <p style={{ color: 'var(--text-secondary)' }}>ID: {site.id}</p>
              <p style={{ color: 'var(--text-secondary)' }}>Name: {site.name}</p>
              <p style={{ color: 'var(--text-secondary)' }}>Config Type: {site.configType}</p>
            </div>
            <h4 style={{ marginBottom: '16px' }}>Components</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px' }}>
              {site.components.map((component) => (
                <div key={component.name} className="card" style={{ padding: '16px' }}>
                  <h5 style={{ marginBottom: '8px' }}>{component.name}</h5>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    {component.address}
                  </p>
                  <div>
                    <label style={{ fontSize: '0.75rem' }}>Select Version</label>
                    <Dropdown
                      options={mockVersions.map((v) => ({ value: v, label: v }))}
                      value={componentVersions[component.name]}
                      onChange={(value) =>
                        setComponentVersions({ ...componentVersions, [component.name]: value })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <div className="form-group">
              <label htmlFor="param-id">Site ID *</label>
              <input
                id="param-id"
                type="text"
                value={siteParams.id}
                onChange={(e) => setSiteParams({ ...siteParams, id: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Unit *</label>
              <Dropdown
                options={mockUnits}
                value={siteParams.unit}
                onChange={(value) => setSiteParams({ ...siteParams, unit: value })}
                placeholder="Select Unit"
              />
            </div>
            <div className="form-group">
              <label>Networks</label>
              <MultiSelect
                options={mockNetworks}
                value={siteParams.networks}
                onChange={(value) => setSiteParams({ ...siteParams, networks: value })}
                placeholder="Select Networks"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Security Settings</h4>
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="enable-ssl"
                  checked={config.enableSSL}
                  onChange={(e) => setConfig({ ...config, enableSSL: e.target.checked })}
                />
                <label htmlFor="enable-ssl">Enable SSL/TLS</label>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Performance Settings</h4>
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="enable-compression"
                  checked={config.enableCompression}
                  onChange={(e) => setConfig({ ...config, enableCompression: e.target.checked })}
                />
                <label htmlFor="enable-compression">Enable Compression</label>
              </div>
              <div className="form-group">
                <label htmlFor="max-connections">Max Connections</label>
                <input
                  id="max-connections"
                  type="number"
                  value={config.maxConnections}
                  onChange={(e) => setConfig({ ...config, maxConnections: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="timeout">Timeout (seconds)</label>
                <input
                  id="timeout"
                  type="number"
                  value={config.timeout}
                  onChange={(e) => setConfig({ ...config, timeout: e.target.value })}
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Logging Settings</h4>
              <div className="form-group">
                <label>Log Level</label>
                <Dropdown
                  options={[
                    { value: 'debug', label: 'Debug' },
                    { value: 'info', label: 'Info' },
                    { value: 'warning', label: 'Warning' },
                    { value: 'error', label: 'Error' },
                  ]}
                  value={config.logLevel}
                  onChange={(value) => setConfig({ ...config, logLevel: value })}
                />
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '16px' }}>Backup Settings</h4>
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="enable-backup"
                  checked={config.enableBackup}
                  onChange={(e) => setConfig({ ...config, enableBackup: e.target.checked })}
                />
                <label htmlFor="enable-backup">Enable Automated Backups</label>
              </div>
              <div className="form-group">
                <label>Backup Frequency</label>
                <Dropdown
                  options={[
                    { value: 'hourly', label: 'Hourly' },
                    { value: 'daily', label: 'Daily' },
                    { value: 'weekly', label: 'Weekly' },
                  ]}
                  value={config.backupFrequency}
                  onChange={(value) => setConfig({ ...config, backupFrequency: value })}
                  disabled={!config.enableBackup}
                />
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: '16px' }}>Monitoring Settings</h4>
              <div className="checkbox-group">
                <input
                  type="checkbox"
                  id="enable-monitoring"
                  checked={config.enableMonitoring}
                  onChange={(e) => setConfig({ ...config, enableMonitoring: e.target.checked })}
                />
                <label htmlFor="enable-monitoring">Enable Monitoring</label>
              </div>
              <div className="form-group">
                <label htmlFor="alert-email">Alert Email</label>
                <input
                  id="alert-email"
                  type="email"
                  value={config.alertEmail}
                  onChange={(e) => setConfig({ ...config, alertEmail: e.target.value })}
                  placeholder="admin@company.com"
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px' }}>Site Information</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '8px', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>ID:</span>
                <span>{siteParams.id}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Name:</span>
                <span>{site.name}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Config Type:</span>
                <span>{site.configType}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Unit:</span>
                <span>{mockUnits.find((u) => u.value === siteParams.unit)?.label || '-'}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Networks:</span>
                <span>
                  {siteParams.networks.length > 0
                    ? siteParams.networks.map((n) => mockNetworks.find((net) => net.value === n)?.label).join(', ')
                    : '-'}
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px' }}>Component Versions</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '8px', fontSize: '0.875rem' }}>
                {site.components.map((comp) => (
                  <>
                    <span key={`${comp.name}-label`} style={{ color: 'var(--text-secondary)' }}>{comp.name}:</span>
                    <span key={`${comp.name}-version`}>{componentVersions[comp.name]}</span>
                  </>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px' }}>Configuration</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '8px', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>SSL/TLS:</span>
                <span>{config.enableSSL ? 'Enabled' : 'Disabled'}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Compression:</span>
                <span>{config.enableCompression ? 'Enabled' : 'Disabled'}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Max Connections:</span>
                <span>{config.maxConnections}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Timeout:</span>
                <span>{config.timeout}s</span>
                <span style={{ color: 'var(--text-secondary)' }}>Log Level:</span>
                <span>{config.logLevel}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Backups:</span>
                <span>{config.enableBackup ? `Enabled (${config.backupFrequency})` : 'Disabled'}</span>
                <span style={{ color: 'var(--text-secondary)' }}>Monitoring:</span>
                <span>{config.enableMonitoring ? 'Enabled' : 'Disabled'}</span>
              </div>
            </div>
          </div>
        );

      case 5:
        const allDone = Object.values(componentProgress).every((cp) => cp.step === 'done' && cp.progress >= 100);

        return (
          <div>
            <h4 style={{ marginBottom: '16px' }}>Setup Progress</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {site.components.map((component) => {
                const progress = componentProgress[component.name];
                if (!progress) return null;

                const stepLabel =
                  progress.step === 'downloading'
                    ? 'Downloading'
                    : progress.step === 'installing'
                    ? 'Installing'
                    : progress.step === 'configuring'
                    ? 'Configuring'
                    : 'Done';

                return (
                  <div key={component.name} className="card" style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                      <h5>{component.name}</h5>
                      {progress.step === 'done' ? (
                        <Badge variant="success">Complete</Badge>
                      ) : (
                        <Badge variant="info">{stepLabel}</Badge>
                      )}
                    </div>
                    <ProgressBar progress={progress.progress} label={stepLabel} />
                  </div>
                );
              })}
            </div>
            {allDone && (
              <div style={{ marginTop: '24px', padding: '16px', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ color: 'var(--color-success)', fontWeight: 600 }}>
                  Setup completed successfully!
                </p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Set Up Site"
      size="large"
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <Button
            variant="secondary"
            onClick={handleBack}
            disabled={currentStep === 1 || currentStep === 5}
          >
            Back
          </Button>
          <div style={{ display: 'flex', gap: '12px' }}>
            {currentStep === 5 && Object.values(componentProgress).every((cp) => cp.step === 'done') ? (
              <Button onClick={onClose}>
                Close
              </Button>
            ) : currentStep < 5 ? (
              <Button onClick={handleNext}>
                Next
              </Button>
            ) : null}
          </div>
        </div>
      }
    >
      <div>
        <Stepper steps={steps} currentStep={currentStep} />
        <div style={{ marginTop: '24px' }}>{renderStep()}</div>
      </div>
    </Modal>
  );
}
