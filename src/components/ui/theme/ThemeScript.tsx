import type { ComponentProps } from 'react';

import { getThemeBootstrapScript } from '@/themes/themeBootstrap';

export function ThemeScript({ nonce }: Pick<ComponentProps<'script'>, 'nonce'>) {

  return (
    <script nonce={nonce} dangerouslySetInnerHTML={{ __html: getThemeBootstrapScript() }} />
  );

}
