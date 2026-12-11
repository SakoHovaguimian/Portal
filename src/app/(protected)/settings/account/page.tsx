import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Page } from '@/components/ui/components/Page';
import { PageHeader } from '@/components/ui/components/PageHeader';
import { portalModules } from '@/config/portalModules';
import { portalIntegrationStrings as copy } from '@/strings';

import { AccountSettings } from '@/modules/account-tools/components/AccountSettings';

export const metadata: Metadata = { title: copy.accountTitle };

export default function AccountPage() {

  if (!portalModules.accountTools) { notFound(); }
  return (
    <Page>
      <PageHeader
        title={copy.accountTitle}
        description={copy.accountDescription}
      />
      <AccountSettings />
    </Page>
  );

}
