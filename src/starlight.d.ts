// Starlight resolves these virtual modules to the configured components at runtime.
declare module 'virtual:starlight/components/LanguageSelect' {
  export { default } from '@astrojs/starlight/components/LanguageSelect.astro';
}

declare module 'virtual:starlight/components/Search' {
  export { default } from '@astrojs/starlight/components/Search.astro';
}

declare module 'virtual:starlight/components/SiteTitle' {
  export { default } from '@astrojs/starlight/components/SiteTitle.astro';
}

declare module 'virtual:starlight/user-config' {
  const config: import('@astrojs/starlight/types').StarlightConfig;
  export default config;
}
