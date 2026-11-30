import { markRaw } from 'vue';
import {
  RocketLaunchIcon,
  HomeIcon,
  BellIcon,
  UserGroupIcon,
  UserIcon,
  UsersIcon,
  ComputerDesktopIcon,
  RectangleGroupIcon,
  ShieldCheckIcon,
  ChartBarSquareIcon,
  Cog6ToothIcon,
  LifebuoyIcon,
  ClipboardDocumentCheckIcon,
  CheckBadgeIcon,
  CpuChipIcon,
} from '@heroicons/vue/24/outline';
import { DeviceManagementIcon, AccessIcon, SsoIcon, SaasManagementIcon, WorkflowIcon } from '@jumpcloud/icons';
import { PamIcon } from '@/stories/projects/mikes-playground/pam-unification/icons/PamIcon';
import { VaultIcon } from '@/stories/projects/mikes-playground/pam-unification/icons/VaultIcon';

import { menuItems as baseMenuItems } from '../policy-management-circuit-migration/demo/policyMigrationMenuItems';

type MenuItem = (typeof baseMenuItems)[number];

const baseDeviceManagement = baseMenuItems.find((item) => item.label === 'Device Management') as MenuItem & {
  items: Array<Record<string, unknown>>;
};

/**
 * Left nav for the Identity Providers page. Mirrors the live admin console,
 * including the purple badges: `isNew` → NEW, `isPreviewBadge` → PREVIEW.
 */
export const idpMenuItems = [
  { label: 'Get Started', leftIcon: markRaw(RocketLaunchIcon) },
  { label: 'Home', leftIcon: markRaw(HomeIcon) },
  {
    label: 'Monitoring',
    leftIcon: markRaw(BellIcon),
    isNew: true,
    items: [
      { label: 'Alerts', count: 131 },
      { label: 'Access Risk', isNew: true },
    ],
  },
  {
    label: 'Identity Management',
    leftIcon: markRaw(UserGroupIcon),
    items: [
      { label: 'Users', leftIcon: markRaw(UserIcon) },
      { label: 'User Groups', leftIcon: markRaw(UsersIcon) },
      { label: 'Agents', leftIcon: markRaw(ComputerDesktopIcon), isPreviewBadge: true },
      { label: 'Agent Groups', leftIcon: markRaw(RectangleGroupIcon), isPreviewBadge: true },
      { separator: true },
      { label: 'Active Directories' },
      { label: 'Cloud Directories' },
      { label: 'HR Directories' },
      { label: 'Identity Providers' },
    ],
  },
  {
    // Same structure as the live console: no badges in this section.
    ...baseDeviceManagement,
    items: baseDeviceManagement.items.map((item) => {
      const { isNew: _isNew, ...rest } = item;
      return rest;
    }),
  },
  {
    label: 'Access',
    leftIcon: markRaw(AccessIcon),
    items: [
      { label: 'SSO Applications', leftIcon: markRaw(SsoIcon) },
      { label: 'Access Requests', leftIcon: markRaw(ClipboardDocumentCheckIcon) },
      { label: 'Access Certification', leftIcon: markRaw(CheckBadgeIcon), isNew: true },
      { label: 'AI & SaaS Management', leftIcon: markRaw(SaasManagementIcon) },
      { label: 'AI Gateway', leftIcon: markRaw(CpuChipIcon), isPreviewBadge: true },
      { label: 'Password Vault', leftIcon: markRaw(VaultIcon), isNew: true },
      { label: 'PAM', leftIcon: markRaw(PamIcon), isNew: true },
      { separator: true },
      { label: 'LDAP' },
      { label: 'RADIUS' },
    ],
  },
  { label: 'Workflows', leftIcon: markRaw(WorkflowIcon), isNew: true },
  {
    label: 'Security',
    leftIcon: markRaw(ShieldCheckIcon),
    items: [
      { label: 'Conditional Access Policies' },
      { label: 'Conditional Lists' },
      { label: 'Certificate Authority', isNew: true },
      { label: 'MFA Configurations' },
      { label: 'Device Trust' },
      { label: 'Access Posture', isNew: true },
      { label: 'Password Policies' },
    ],
  },
  { label: 'User Assistant', leftIcon: markRaw(LifebuoyIcon), isPreviewBadge: true },
  {
    label: 'Insights',
    leftIcon: markRaw(ChartBarSquareIcon),
    items: [{ label: 'Reports' }, { label: 'Directory Insights' }],
  },
  { label: 'Settings', leftIcon: markRaw(Cog6ToothIcon) },
];
