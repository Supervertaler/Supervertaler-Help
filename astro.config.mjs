// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

// Sidebar structure is generated from SUMMARY.md (the GitBook-canonical
// nav) by _migrate/generate_sidebar.py.  Re-run that script whenever
// SUMMARY.md changes; the JS output is committed so Cloudflare Pages
// builds don't depend on Python.
import sidebar from './src/generated/sidebar.js';

// https://astro.build/config
export default defineConfig({
  // Production URL for sitemap / canonical / OpenGraph tags.
  // Update if the chosen subdomain changes.
  site: 'https://docs.supervertaler.com',

  // Retired URLs.  Context Awareness became Context layers and moved to the
  // top level of the Trados tree in September 2026; the old path was linked
  // from several pages and is in the index, so it redirects rather than 404s.
  redirects: {
    '/trados/ai-assistant/context-awareness/': '/trados/context-layers/',
    // SuperVoice was two pages - commands, and a "Dictation" page that had
    // grown to hold selection and numbers as well. One page now (2026-09-17);
    // the old address is linked from the 18.20.191 release notes.
    '/trados/voice-commands/dictation/': '/trados/voice-commands/',
    // Workbench's Clipboard Manager was removed in v1.10.374 (2026-11-02):
    // Sidekick is the clipboard tool. Workbench 1.10.373 and older still
    // open this address from their Help buttons.
    '/workbench/clipboard/overview/': '/sidekick/clipboard/',
    // SuperVault was renamed EverTM before release (2026-11-09); the old page was
    // live from 8 Nov, so its address keeps working.
    '/trados/supervault/': '/trados/evertm/',
  },

  integrations: [
    starlight({
      title: 'Supervertaler Docs',
      description: 'Help and documentation for Supervertaler – AI translation, terminology and search inside Trados Studio and memoQ.',

      // Starlight links /favicon.svg by itself; these are the fallbacks for
      // browsers that do not take an SVG favicon, and for iOS. All three
      // files are the product site's, copied in - see its tools/make-icons.py,
      // which is where the mark is generated.
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: '32x32' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
      ],

      // Component overrides — see ./src/components/ for the customisations.
      // Banner:  a product's status notice (see src/products.ts).
      // Head:    injects per-page Pagefind product filter metadata.
      // Search:  replaces the default Pagefind UI with a custom one that
      //          scopes by current section and groups results by product.
      // Sidebar: hides the OTHER product's tree on a product page (so
      //          /trados/* shows only Trados, /workbench/* shows only
      //          Workbench).  Landing page and other non-product pages
      //          still see both trees.
      components: {
        // Banner:  a product's status notice across its pages.
        Banner: './src/components/Banner.astro',
        Head: './src/components/Head.astro',
        Search: './src/components/Search.astro',
        Sidebar: './src/components/Sidebar.astro',
        SocialIcons: './src/components/SocialIcons.astro',
        // Footer: default footer + a small "AI-readable docs" note
        // linking the llms.txt endpoints generated at build time; the
        // per-product subset link follows the page's own product.
        Footer: './src/components/Footer.astro',
      },

      // Theme tweaks (sidebar shading, etc.) — see src/styles/custom.css.
      customCss: ['./src/styles/custom.css'],

      // Sidebar structure imported from ./src/generated/sidebar.js, which
      // is generated from SUMMARY.md by _migrate/generate_sidebar.py.
      // One top-level group per product (see src/products.ts), each with the
      // original GitBook section grouping (Get Started, Features,
      // Settings, Reference, etc.) and human-readable labels.
      //
      // The custom Sidebar override (./src/components/Sidebar.astro) hides
      // the OTHER product's tree when the user is on a product page, so
      // /trados/* shows only Trados and /workbench/* shows only Workbench.
      sidebar,

      // Social / external links shown in the top-right of the header.
      social: [
        {
          icon: 'github',
          label: 'GitHub: Supervertaler for Trados',
          href: 'https://github.com/Supervertaler/Supervertaler-for-Trados',
        },
        {
          icon: 'github',
          label: 'GitHub: Supervertaler for memoQ',
          href: 'https://github.com/Supervertaler/Supervertaler-for-memoQ',
        },
        {
          icon: 'github',
          label: 'GitHub: Supervertaler Sidekick',
          href: 'https://github.com/Supervertaler/Supervertaler-Sidekick',
        },
        {
          icon: 'external',
          label: 'supervertaler.com',
          href: 'https://supervertaler.com',
        },
      ],

      // llms.txt for AI agents (https://llmstxt.org/): generates
      //   /llms.txt        — index with links to the docs as Markdown
      //   /llms-full.txt   — the entire docs in one Markdown file
      //   /llms-small.txt  — abridged version for small context windows
      // plus per-product subsets under /_llms-txt/. Supervertaler ships
      // an MCP server, so being conveniently machine-readable is part
      // of the product story, not just SEO. Pinned to 0.7.x — newer
      // plugin versions require Starlight >= 0.38.
      plugins: [
        starlightLlmsTxt({
          details:
            'Supervertaler for Trados is a Trados Studio plugin: TermLens live ' +
            'terminology, an AI assistant, batch translate and proofread, ' +
            'SuperSearch cross-file search, the SuperMemory knowledge base, and ' +
            'an MCP server that connects AI assistants to the live Studio ' +
            'session. Supervertaler for memoQ is a memoQ plugin with a ' +
            'self-learning AI translation engine and glossary enforcement. ' +
            'Supervertaler Sidekick is a free system-wide toolbox for ' +
            'translators: clipboard history, snippets, text expansion, ' +
            'multi-engine translation, AI actions and terminology searches ' +
            'over any application. Supervertaler Workbench is a free, ' +
            'open-source standalone CAT tool with AI translation, translation ' +
            'memory, terminology and QA. Supervertaler Tulip is a small Windows ' +
            'program for looking around in translation memories (TMX and Trados ' +
            '.sdltm) and editing TMX files; it is under development and not ' +
            'released yet.',
          optionalLinks: [
            {
              label: 'supervertaler.com',
              url: 'https://supervertaler.com',
              description: 'Product website',
            },
            {
              label: 'GitHub: Supervertaler for Trados',
              url: 'https://github.com/Supervertaler/Supervertaler-for-Trados',
              description: 'Supervertaler for Trados issues and releases',
            },
            {
              label: 'RWS AppStore',
              url: 'https://appstore.rws.com/plugin/432',
              description: 'Where the plugin is distributed',
            },
            {
              label: 'GitHub: Supervertaler Sidekick',
              url: 'https://github.com/Supervertaler/Supervertaler-Sidekick',
              description: 'Supervertaler Sidekick source and releases',
            },
            {
              label: 'GitHub: Workbench',
              url: 'https://github.com/Supervertaler/Supervertaler-Workbench',
              description:
                'Supervertaler Workbench source and releases',
            },
          ],
          customSets: [
            {
              label: 'Supervertaler for Trados',
              description:
                'Docs for the Trados Studio plugin only',
              paths: ['trados/**'],
            },
            {
              label: 'Supervertaler for memoQ',
              description:
                'Docs for the memoQ plugin only',
              paths: ['memoq/**'],
            },
            {
              label: 'Supervertaler Sidekick',
              description:
                'Docs for the Sidekick system-wide toolbox only',
              paths: ['sidekick/**'],
            },
            {
              label: 'Supervertaler Workbench',
              description:
                'Docs for the standalone Workbench app only',
              paths: ['workbench/**'],
            },
            {
              label: 'Supervertaler Tulip',
              description:
                'Docs for the Tulip translation memory viewer and editor only',
              paths: ['tulip/**'],
            },
          ],
        }),
      ],

    }),
  ],

  // Default Astro publicDir is `./public/`; we don't override it.  The legacy
  // `.gitbook/assets/` folder is copied into `dist/.gitbook/assets/` by a
  // post-build script (see _migrate/copy-gitbook-assets.mjs, wired into
  // `npm run build`) so existing `../../.gitbook/assets/foo.png` references
  // in the .md files resolve without any page-body sweep.
});
