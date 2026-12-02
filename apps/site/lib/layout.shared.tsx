import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

export const gitConfig = {
  user: 'ahmetahin',
  repo: 'kapadokya',
  branch: 'main'
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const baseOptions: BaseLayoutProps = {
  nav: {
    title: (
      <span className="flex items-center gap-2">
        <img src={`${basePath}/gosite-logo-light.png`} alt="GoSite" height={28} className="h-7 w-auto dark:hidden" />
        <img src={`${basePath}/gosite-logo-dark.png`} alt="GoSite" height={28} className="hidden h-7 w-auto dark:block" />
        <span className="font-semibold">Kapadokya</span>
      </span>
    )
  },
  links: [
    {
      text: 'Documentation',
      url: '/docs',
      on: 'nav'
    },
    {
      text: 'gosite.tr',
      url: 'https://www.gosite.tr',
      external: true,
      on: 'nav'
    }
  ],
  githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`
};
