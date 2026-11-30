import type { Meta, StoryObj } from '@storybook/vue3';
import { ref, markRaw, defineComponent, computed, watch, h } from 'vue';
import {
  AppNavigation,
  PageHeader,
  CollapsiblePanel,
  FormField,
  LinkText,
  ConfigPageLayout,
  PageSaveBar,
  MessageNotification,
  SeverityDialog,
  DataTable as CircuitDataTable,
  DataTableCellText,
  DataTableCellLink,
} from '@jumpcloud/circuit/components';
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Tag from 'primevue/tag';
import {
  ShieldCheckIcon,
  KeyIcon,
  LockClosedIcon,
  UsersIcon,
  ServerStackIcon,
  TrashIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/vue/24/outline';

import TopBar from '@/components/AdminTopBar.vue';
import CircuitFileUpload from '@/components/CircuitFileUpload.vue';

import { profileMenuItems } from '../policy-management-circuit-migration/demo/policyMigrationMenuItems';
import { idpMenuItems } from './idpMenuItems';

// ─── Constants ─────────────────────────────────────────────────────

const INITIAL_IDP_NAME = 'Name';
const INITIAL_CLIENT_ID = 'id';
const GOOGLE_IDP_URL = 'https://accounts.google.com';

const IMPORT_USERS_DETAIL =
  'To use federated device authentication, Google users must first be synced to JumpCloud. If you haven’t set up a Google Workspace Cloud Directory integration yet, select Configure to do so now.';

const RESTRICTED_PASSWORDS_DETAIL =
  'We recommend enabling externally managed passwords when federated authentication is enabled to prevent users from changing their password in JumpCloud.';

const routingPolicyData = [
  { id: 1, name: 'Name Routing Policy', assignment: '1 User Group', status: 'Enabled' },
];

const provisioningData = [
  { id: 1, type: 'Self-Service Account Provisioning', os: 'Mac', status: 'Enabled', policy: '--' },
  { id: 2, type: 'Self-Service Account Provisioning', os: 'Windows', status: 'Enabled', policy: '2 Policies' },
  { id: 3, type: 'Automated Device Enrollment', os: 'Mac', status: 'Enabled', policy: '--' },
];

type Row = Record<string, unknown>;

// Status cell: Circuit Tag (success) for Enabled, neutral otherwise
const StatusTagCell = defineComponent({
  name: 'StatusTagCell',
  props: { label: { type: String, required: true } },
  setup(props) {
    return () =>
      h(Tag, {
        value: props.label,
        severity: props.label === 'Enabled' ? 'success' : 'secondary',
      });
  },
});
const statusTag = (sp: { data: Row }) => ({ label: String(sp.data.status) });

const text = (field: string) => (sp: { data: Row }) => ({ label: String(sp.data[field]) });
const configureLink = () => ({ label: 'Configure', href: '#' });

const routingPolicyColumns = [
  { field: 'name', header: 'Routing Policy Name', component: markRaw(DataTableCellText), componentProps: text('name') },
  { field: 'assignment', header: 'Assignment', component: markRaw(DataTableCellText), componentProps: text('assignment') },
  { field: 'status', header: 'Status', component: markRaw(StatusTagCell), componentProps: statusTag },
  { field: 'configure', header: '', component: markRaw(DataTableCellLink), componentProps: configureLink },
];

const provisioningColumns = [
  { field: 'type', header: 'Type', component: markRaw(DataTableCellText), componentProps: text('type') },
  { field: 'os', header: 'OS', component: markRaw(DataTableCellText), componentProps: text('os') },
  { field: 'status', header: 'Status', component: markRaw(StatusTagCell), componentProps: statusTag },
  {
    field: 'policy',
    header: 'Policy',
    component: markRaw(DataTableCellLink),
    componentProps: (sp: { data: Row }) => ({ label: String(sp.data.policy), href: sp.data.policy === '--' ? undefined : '#' }),
  },
  { field: 'configure', header: '', component: markRaw(DataTableCellLink), componentProps: configureLink },
];

// ─── Page Component ────────────────────────────────────────────────

const IdentityProviderGooglePage = defineComponent({
  name: 'IdentityProviderGooglePage',
  components: {
    AppNavigation,
    PageHeader,
    CollapsiblePanel,
    FormField,
    LinkText,
    ConfigPageLayout,
    PageSaveBar,
    MessageNotification,
    SeverityDialog,
    CircuitDataTable,
    CircuitFileUpload,
    TopBar,
    PvButton: Button,
    PvInputText: InputText,
    ShieldCheckIcon,
    KeyIcon,
    LockClosedIcon,
    UsersIcon,
    ServerStackIcon,
    TrashIcon,
    ArrowTopRightOnSquareIcon,
  },
  setup() {
    const idpName = ref(INITIAL_IDP_NAME);
    const clientId = ref(INITIAL_CLIENT_ID);
    const clientSecret = ref('');
    const certificateFile = ref<string | null>(null);
    const certificateKeyFile = ref<string | null>(null);

    const baseline = ref({
      idpName: INITIAL_IDP_NAME,
      clientId: INITIAL_CLIENT_ID,
      clientSecret: '',
      certificateFile: null as string | null,
      certificateKeyFile: null as string | null,
    });

    const showImportBanner = ref(true);
    const showPasswordBanner = ref(true);
    const showDeleteDialog = ref(false);
    const isSaving = ref(false);
    const showSavedConfirmation = ref(false);

    const isDirty = computed(
      () =>
        idpName.value !== baseline.value.idpName
        || clientId.value !== baseline.value.clientId
        || clientSecret.value !== baseline.value.clientSecret
        || certificateFile.value !== baseline.value.certificateFile
        || certificateKeyFile.value !== baseline.value.certificateKeyFile,
    );

    watch(isDirty, (dirty) => {
      if (dirty) showSavedConfirmation.value = false;
    });

    function handleDiscard() {
      idpName.value = baseline.value.idpName;
      clientId.value = baseline.value.clientId;
      clientSecret.value = baseline.value.clientSecret;
      certificateFile.value = baseline.value.certificateFile;
      certificateKeyFile.value = baseline.value.certificateKeyFile;
      showSavedConfirmation.value = false;
    }

    async function handleSave() {
      isSaving.value = true;
      await new Promise((resolve) => setTimeout(resolve, 600));
      baseline.value = {
        idpName: idpName.value,
        clientId: clientId.value,
        clientSecret: clientSecret.value,
        certificateFile: certificateFile.value,
        certificateKeyFile: certificateKeyFile.value,
      };
      isSaving.value = false;
      showSavedConfirmation.value = true;
      setTimeout(() => {
        showSavedConfirmation.value = false;
      }, 2000);
    }

    return {
      menuItems: idpMenuItems,
      profileMenuItems,
      GOOGLE_IDP_URL,
      IMPORT_USERS_DETAIL,
      RESTRICTED_PASSWORDS_DETAIL,
      routingPolicyData,
      routingPolicyColumns,
      provisioningData,
      provisioningColumns,
      idpName,
      clientId,
      clientSecret,
      certificateFile,
      certificateKeyFile,
      showImportBanner,
      showPasswordBanner,
      showDeleteDialog,
      isDirty,
      isSaving,
      showSavedConfirmation,
      handleDiscard,
      handleSave,
      shieldIcon: markRaw(ShieldCheckIcon),
    };
  },
  template: `
    <div class="flex h-screen overflow-hidden">
      <AppNavigation
        :menuItems="menuItems"
        :profileMenuItems="profileMenuItems"
        activeItem="identity management"
        :collapsible="true"
        :topNavToggle="true"
      />
      <div class="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <TopBar />

        <PageHeader title="Name" :icon="shieldIcon">
          <template #actions>
            <PvButton
              label="Delete IdP"
              severity="danger"
              variant="outlined"
              @click="showDeleteDialog = true"
            >
              <template #icon>
                <TrashIcon class="size-4" />
              </template>
            </PvButton>
          </template>
        </PageHeader>

        <div class="flex-1 overflow-auto bg-neutral-surface min-h-0">
          <ConfigPageLayout class="w-full! min-h-full" maxWidth="1024">
            <div class="flex flex-col gap-md pb-32">
              <MessageNotification
                v-if="showImportBanner"
                severity="info"
                title="Import Users"
                :detail="IMPORT_USERS_DETAIL"
                closable
                @close="showImportBanner = false"
              >
                <template #button>
                  <PvButton label="Configure" severity="secondary" size="small" />
                </template>
              </MessageNotification>

              <CollapsiblePanel header="Google Identity Provider Configuration">
                <template #titleicon="iconProps">
                  <KeyIcon :class="iconProps.class" />
                </template>
                <template #actions>
                  <LinkText label="Learn More" href="#" target="_blank" />
                </template>

                <div class="flex flex-col gap-md">
                  <p class="text-body-md text-neutral-subtle m-0">
                    Configure an Identity Provider (IdP) to enable federated authentication to allow users to authenticate with this IdP instead of JumpCloud.
                  </p>

                  <FormField label="Identity Provider Name" required>
                    <template #default="{ inputId }">
                      <PvInputText :id="inputId" v-model="idpName" class="w-full" />
                    </template>
                  </FormField>

                  <FormField label="Google IdP URL" required>
                    <template #default="{ inputId }">
                      <PvInputText :id="inputId" :modelValue="GOOGLE_IDP_URL" disabled class="w-full" />
                    </template>
                  </FormField>

                  <FormField label="Client ID" required>
                    <template #default="{ inputId }">
                      <PvInputText :id="inputId" v-model="clientId" class="w-full" />
                    </template>
                  </FormField>

                  <FormField label="Client Secret">
                    <template #default="{ inputId }">
                      <PvInputText
                        :id="inputId"
                        v-model="clientSecret"
                        type="password"
                        placeholder="(Optional) Update Client Secret"
                        class="w-full"
                      />
                    </template>
                  </FormField>
                </div>
              </CollapsiblePanel>

              <CollapsiblePanel header="Device Login Configuration">
                <template #titleicon="iconProps">
                  <LockClosedIcon :class="iconProps.class" />
                </template>
                <template #actions>
                  <LinkText label="Learn More" href="#" target="_blank" />
                </template>

                <div class="flex flex-col gap-md">
                  <p class="text-body-md text-neutral-subtle m-0">
                    Upload the required LDAP Certificate and Key to enable Device Login.
                  </p>
                  <div class="grid grid-cols-2 gap-x-6 gap-y-4">
                    <FormField label="Google LDAP Client Certificate">
                      <template #default>
                        <CircuitFileUpload v-model="certificateFile" />
                      </template>
                    </FormField>
                    <FormField label="Google LDAP Client Certificate Key">
                      <template #default>
                        <CircuitFileUpload v-model="certificateKeyFile" />
                      </template>
                    </FormField>
                  </div>
                </div>
              </CollapsiblePanel>

              <CollapsiblePanel header="Authentication">
                <template #titleicon="iconProps">
                  <UsersIcon :class="iconProps.class" />
                </template>

                <div class="flex flex-col gap-md">
                  <p class="text-body-md text-neutral-subtle m-0">
                    Add a routing policy to assign users to this Identity Provider.
                  </p>
                  <CircuitDataTable :data="routingPolicyData" :columns="routingPolicyColumns" dataKey="id" />

                  <MessageNotification
                    v-if="showPasswordBanner"
                    severity="info"
                    title="Restricted Passwords"
                    :detail="RESTRICTED_PASSWORDS_DETAIL"
                    closable
                    @close="showPasswordBanner = false"
                  >
                    <template #button>
                      <LinkText label="Learn More" href="#" target="_blank" />
                    </template>
                  </MessageNotification>
                </div>
              </CollapsiblePanel>

              <CollapsiblePanel header="Device Account Provisioning">
                <template #titleicon="iconProps">
                  <ServerStackIcon :class="iconProps.class" />
                </template>

                <div class="flex flex-col gap-md">
                  <p class="text-body-md text-neutral-subtle m-0">
                    Device Account Provisioning can be enabled via Sign In with JumpCloud or Automated Device Enrollment. Users logging into a device for the first time will sign in with their Google credentials. This will also create a local user on the device.
                  </p>
                  <CircuitDataTable :data="provisioningData" :columns="provisioningColumns" dataKey="id" />
                </div>
              </CollapsiblePanel>
            </div>
          </ConfigPageLayout>
        </div>

        <PageSaveBar
          :visible="isDirty"
          :saving="isSaving"
          :saved="showSavedConfirmation"
          message="You have unsaved changes"
          saveLabel="Update"
          discardLabel="Cancel"
          @save="handleSave"
          @discard="handleDiscard"
        />

        <SeverityDialog
          v-model:visible="showDeleteDialog"
          dialogTitle="Delete Identity Provider"
          variant="sev3"
          messageTitle="Irreversible Action"
          messageContent="Users assigned to this Identity Provider will no longer be able to authenticate with it."
          dialogContent="This will **permanently** delete the Identity Provider and its routing policies."
          confirmationValue="DELETE"
          confirmationText="To proceed, enter <value>."
          actionText="Delete IdP"
          cancelText="Cancel"
          @action="showDeleteDialog = false"
          @cancel="showDeleteDialog = false"
        />
      </div>
    </div>
  `,
});

export { IdentityProviderGooglePage };

const meta: Meta<typeof IdentityProviderGooglePage> = {
  title: "Projects/Mike's Playground/Identity Providers/Google Identity Provider",
  component: IdentityProviderGooglePage,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof IdentityProviderGooglePage>;

export const Default: Story = {};
