export interface Component {
  name: string;
  address: string;
  status: 'active' | 'inactive' | 'pending';
  selectedVersion?: string;
  cpu?: string;
  system?: string;
  memory?: string;
}

export interface Site {
  id: string;
  name: string;
  configType: string;
  info?: string;
  components: Component[];
}

export interface ConfigType {
  name: string;
  components: Component[];
}

export interface Credential {
  id: string;
  name: string;
}

export interface MonitoringAction {
  id: string;
  type: string;
  user: string;
  status: 'success' | 'failed' | 'pending';
  timestamp: string;
}

export const mockConfigTypes: ConfigType[] = [
  {
    name: 'Standard Web Server',
    components: [
      {
        name: 'Web Server',
        address: '',
        status: 'inactive',
        cpu: '2.4 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '8 GB',
      },
      {
        name: 'Database',
        address: '',
        status: 'inactive',
        cpu: '3.0 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '16 GB',
      },
      {
        name: 'Cache Server',
        address: '',
        status: 'inactive',
        cpu: '2.0 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '4 GB',
      },
    ],
  },
  {
    name: 'Enterprise Application',
    components: [
      {
        name: 'App Server',
        address: '',
        status: 'inactive',
        cpu: '3.2 GHz',
        system: 'Windows Server 2022',
        memory: '32 GB',
      },
      {
        name: 'Load Balancer',
        address: '',
        status: 'inactive',
        cpu: '2.8 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '8 GB',
      },
      {
        name: 'Database Cluster',
        address: '',
        status: 'inactive',
        cpu: '3.5 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '64 GB',
      },
      {
        name: 'Message Queue',
        address: '',
        status: 'inactive',
        cpu: '2.4 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '16 GB',
      },
    ],
  },
  {
    name: 'Microservices Platform',
    components: [
      {
        name: 'API Gateway',
        address: '',
        status: 'inactive',
        cpu: '2.8 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '8 GB',
      },
      {
        name: 'Service Mesh',
        address: '',
        status: 'inactive',
        cpu: '3.0 GHz',
        system: 'Kubernetes',
        memory: '16 GB',
      },
      {
        name: 'Monitoring Stack',
        address: '',
        status: 'inactive',
        cpu: '2.4 GHz',
        system: 'Linux Ubuntu 22.04',
        memory: '12 GB',
      },
    ],
  },
];

export const mockSites: Site[] = [
  {
    id: 'site-001',
    name: 'Production Main',
    configType: 'Enterprise Application',
    info: 'Primary production environment',
    components: [
      {
        name: 'App Server',
        address: '192.168.1.10',
        status: 'active',
        selectedVersion: '2.0.0',
      },
      {
        name: 'Load Balancer',
        address: '192.168.1.11',
        status: 'active',
        selectedVersion: '1.5.0',
      },
      {
        name: 'Database Cluster',
        address: '192.168.1.20',
        status: 'active',
        selectedVersion: '3.1.0',
      },
      {
        name: 'Message Queue',
        address: '192.168.1.30',
        status: 'active',
        selectedVersion: '2.2.0',
      },
    ],
  },
  {
    id: 'site-002',
    name: 'Development',
    configType: 'Standard Web Server',
    info: 'Development testing environment',
    components: [
      {
        name: 'Web Server',
        address: '10.0.0.50',
        status: 'active',
        selectedVersion: '1.8.0',
      },
      {
        name: 'Database',
        address: '10.0.0.51',
        status: 'active',
        selectedVersion: '2.1.0',
      },
      {
        name: 'Cache Server',
        address: '10.0.0.52',
        status: 'pending',
        selectedVersion: '1.0.0',
      },
    ],
  },
  {
    id: 'site-003',
    name: 'Staging Environment',
    configType: 'Microservices Platform',
    components: [
      {
        name: 'API Gateway',
        address: '172.16.0.10',
        status: 'active',
        selectedVersion: '2.5.0',
      },
      {
        name: 'Service Mesh',
        address: '172.16.0.20',
        status: 'active',
        selectedVersion: '1.9.0',
      },
      {
        name: 'Monitoring Stack',
        address: '172.16.0.30',
        status: 'inactive',
        selectedVersion: '1.0.0',
      },
    ],
  },
];

export const mockCredentials: Credential[] = [
  { id: 'cred-001', name: 'Admin SSH Key' },
  { id: 'cred-002', name: 'Database Admin' },
  { id: 'cred-003', name: 'Service Account' },
  { id: 'cred-004', name: 'Deploy User' },
  { id: 'cred-005', name: 'Monitoring Agent' },
];

export const mockVersions = ['1.0.0', '1.1.0', '1.5.0', '1.8.0', '1.9.0', '2.0.0', '2.1.0', '2.2.0', '2.5.0', '3.0.0', '3.1.0'];

export const mockUnits = [
  { value: 'unit-1', label: 'Unit Alpha' },
  { value: 'unit-2', label: 'Unit Beta' },
  { value: 'unit-3', label: 'Unit Gamma' },
  { value: 'unit-4', label: 'Unit Delta' },
];

export const mockNetworks = [
  { value: 'net-1', label: 'Production Network' },
  { value: 'net-2', label: 'Development Network' },
  { value: 'net-3', label: 'Management Network' },
  { value: 'net-4', label: 'DMZ Network' },
];

export const mockMonitoringActions: MonitoringAction[] = [
  {
    id: 'action-001',
    type: 'Deployment',
    user: 'john.doe@company.com',
    status: 'success',
    timestamp: '2024-02-25T10:30:00Z',
  },
  {
    id: 'action-002',
    type: 'Configuration Update',
    user: 'jane.smith@company.com',
    status: 'success',
    timestamp: '2024-02-25T09:15:00Z',
  },
  {
    id: 'action-003',
    type: 'Backup',
    user: 'system@company.com',
    status: 'success',
    timestamp: '2024-02-25T08:00:00Z',
  },
  {
    id: 'action-004',
    type: 'Security Scan',
    user: 'security@company.com',
    status: 'failed',
    timestamp: '2024-02-25T07:45:00Z',
  },
  {
    id: 'action-005',
    type: 'Health Check',
    user: 'system@company.com',
    status: 'success',
    timestamp: '2024-02-25T07:00:00Z',
  },
  {
    id: 'action-006',
    type: 'Deployment',
    user: 'bob.wilson@company.com',
    status: 'pending',
    timestamp: '2024-02-25T06:30:00Z',
  },
  {
    id: 'action-007',
    type: 'Rollback',
    user: 'john.doe@company.com',
    status: 'success',
    timestamp: '2024-02-24T22:15:00Z',
  },
  {
    id: 'action-008',
    type: 'Configuration Update',
    user: 'jane.smith@company.com',
    status: 'failed',
    timestamp: '2024-02-24T20:00:00Z',
  },
];
