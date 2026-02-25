import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';

type Platform = 'windows' | 'linux';
type AuthMethod = 'password' | 'ssh';

export function Registration() {
  const { showToast } = useToast();
  const [platform, setPlatform] = useState<Platform>('windows');
  const [windowsForm, setWindowsForm] = useState({
    username: '',
    displayName: '',
    isDomain: false,
    domainName: '',
    password: '',
  });
  const [linuxForm, setLinuxForm] = useState({
    username: '',
    displayName: '',
    authMethod: 'password' as AuthMethod,
    password: '',
    sshKey: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateWindowsForm = () => {
    const newErrors: Record<string, string> = {};
    if (!windowsForm.username) newErrors.username = 'Username is required';
    if (!windowsForm.displayName) newErrors.displayName = 'Display Name is required';
    if (windowsForm.isDomain && !windowsForm.domainName) newErrors.domainName = 'Domain Name is required';
    if (!windowsForm.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const validateLinuxForm = () => {
    const newErrors: Record<string, string> = {};
    if (!linuxForm.username) newErrors.username = 'Username is required';
    if (!linuxForm.displayName) newErrors.displayName = 'Display Name is required';
    if (linuxForm.authMethod === 'password' && !linuxForm.password) {
      newErrors.password = 'Password is required';
    }
    if (linuxForm.authMethod === 'ssh' && !linuxForm.sshKey) {
      newErrors.sshKey = 'SSH Key is required';
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = platform === 'windows' ? validateWindowsForm() : validateLinuxForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    showToast('Registration submitted successfully', 'success');
    setErrors({});

    if (platform === 'windows') {
      setWindowsForm({
        username: '',
        displayName: '',
        isDomain: false,
        domainName: '',
        password: '',
      });
    } else {
      setLinuxForm({
        username: '',
        displayName: '',
        authMethod: 'password',
        password: '',
        sshKey: '',
      });
    }
  };

  const isFormValid = () => {
    if (platform === 'windows') {
      return (
        windowsForm.username &&
        windowsForm.displayName &&
        windowsForm.password &&
        (!windowsForm.isDomain || windowsForm.domainName)
      );
    } else {
      return (
        linuxForm.username &&
        linuxForm.displayName &&
        ((linuxForm.authMethod === 'password' && linuxForm.password) ||
          (linuxForm.authMethod === 'ssh' && linuxForm.sshKey))
      );
    }
  };

  return (
    <Layout title="Registration">
      <div style={{ maxWidth: '600px' }}>
        <div className="card">
          <div style={{ marginBottom: '24px', display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)' }}>
            <button
              className={`button ${platform === 'windows' ? 'button-primary' : 'button-ghost'}`}
              onClick={() => setPlatform('windows')}
              style={{ borderRadius: '0', borderBottom: platform === 'windows' ? '2px solid var(--color-primary)' : 'none' }}
            >
              Windows
            </button>
            <button
              className={`button ${platform === 'linux' ? 'button-primary' : 'button-ghost'}`}
              onClick={() => setPlatform('linux')}
              style={{ borderRadius: '0', borderBottom: platform === 'linux' ? '2px solid var(--color-primary)' : 'none' }}
            >
              Linux
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {platform === 'windows' ? (
              <>
                <div className="form-group">
                  <label htmlFor="win-username">Username *</label>
                  <input
                    id="win-username"
                    type="text"
                    value={windowsForm.username}
                    onChange={(e) => {
                      setWindowsForm({ ...windowsForm, username: e.target.value });
                      setErrors({ ...errors, username: '' });
                    }}
                  />
                  {errors.username && <div className="error-text">{errors.username}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="win-display-name">Display Name *</label>
                  <input
                    id="win-display-name"
                    type="text"
                    value={windowsForm.displayName}
                    onChange={(e) => {
                      setWindowsForm({ ...windowsForm, displayName: e.target.value });
                      setErrors({ ...errors, displayName: '' });
                    }}
                  />
                  {errors.displayName && <div className="error-text">{errors.displayName}</div>}
                </div>

                <div className="form-group">
                  <div className="checkbox-group">
                    <input
                      id="is-domain"
                      type="checkbox"
                      checked={windowsForm.isDomain}
                      onChange={(e) =>
                        setWindowsForm({ ...windowsForm, isDomain: e.target.checked })
                      }
                    />
                    <label htmlFor="is-domain">Is Domain?</label>
                  </div>
                </div>

                {windowsForm.isDomain && (
                  <div className="form-group">
                    <label htmlFor="domain-name">Domain Name *</label>
                    <input
                      id="domain-name"
                      type="text"
                      value={windowsForm.domainName}
                      onChange={(e) => {
                        setWindowsForm({ ...windowsForm, domainName: e.target.value });
                        setErrors({ ...errors, domainName: '' });
                      }}
                    />
                    {errors.domainName && <div className="error-text">{errors.domainName}</div>}
                  </div>
                )}

                <div className="form-group">
                  <label htmlFor="win-password">Password *</label>
                  <input
                    id="win-password"
                    type="password"
                    value={windowsForm.password}
                    onChange={(e) => {
                      setWindowsForm({ ...windowsForm, password: e.target.value });
                      setErrors({ ...errors, password: '' });
                    }}
                  />
                  {errors.password && <div className="error-text">{errors.password}</div>}
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="linux-username">Username *</label>
                  <input
                    id="linux-username"
                    type="text"
                    value={linuxForm.username}
                    onChange={(e) => {
                      setLinuxForm({ ...linuxForm, username: e.target.value });
                      setErrors({ ...errors, username: '' });
                    }}
                  />
                  {errors.username && <div className="error-text">{errors.username}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="linux-display-name">Display Name *</label>
                  <input
                    id="linux-display-name"
                    type="text"
                    value={linuxForm.displayName}
                    onChange={(e) => {
                      setLinuxForm({ ...linuxForm, displayName: e.target.value });
                      setErrors({ ...errors, displayName: '' });
                    }}
                  />
                  {errors.displayName && <div className="error-text">{errors.displayName}</div>}
                </div>

                <div className="form-group">
                  <label>Authentication Method *</label>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div className="radio-group">
                      <input
                        id="auth-password"
                        type="radio"
                        name="authMethod"
                        checked={linuxForm.authMethod === 'password'}
                        onChange={() => setLinuxForm({ ...linuxForm, authMethod: 'password' })}
                      />
                      <label htmlFor="auth-password">Password</label>
                    </div>
                    <div className="radio-group">
                      <input
                        id="auth-ssh"
                        type="radio"
                        name="authMethod"
                        checked={linuxForm.authMethod === 'ssh'}
                        onChange={() => setLinuxForm({ ...linuxForm, authMethod: 'ssh' })}
                      />
                      <label htmlFor="auth-ssh">SSH Key</label>
                    </div>
                  </div>
                </div>

                {linuxForm.authMethod === 'password' ? (
                  <div className="form-group">
                    <label htmlFor="linux-password">Password *</label>
                    <input
                      id="linux-password"
                      type="password"
                      value={linuxForm.password}
                      onChange={(e) => {
                        setLinuxForm({ ...linuxForm, password: e.target.value });
                        setErrors({ ...errors, password: '' });
                      }}
                    />
                    {errors.password && <div className="error-text">{errors.password}</div>}
                  </div>
                ) : (
                  <div className="form-group">
                    <label htmlFor="ssh-key">SSH Key *</label>
                    <textarea
                      id="ssh-key"
                      value={linuxForm.sshKey}
                      onChange={(e) => {
                        setLinuxForm({ ...linuxForm, sshKey: e.target.value });
                        setErrors({ ...errors, sshKey: '' });
                      }}
                      rows={6}
                      placeholder="Paste your SSH public key here..."
                    />
                    {errors.sshKey && <div className="error-text">{errors.sshKey}</div>}
                  </div>
                )}
              </>
            )}

            <div style={{ marginTop: '24px' }}>
              <Button type="submit" disabled={!isFormValid()}>
                Submit Registration
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}
