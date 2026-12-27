import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = JSON.parse(
  fs.readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
);
const PACKAGE_NAME = pkg.name || 'akira-astro';

const VIRTUAL_CONFIG_ID = 'virtual:akira/config';
const RESOLVED_CONFIG_ID = '\0' + VIRTUAL_CONFIG_ID;

const VIRTUAL_USER_CONSTS_ID = 'virtual:akira/user-consts';
const RESOLVED_USER_CONSTS_ID = '\0' + VIRTUAL_USER_CONSTS_ID;

const COMPONENT_VIRTUAL_PREFIX = 'virtual:akira/components/';

const OVERRIDABLE_COMPONENTS = [
  'BaseHead',
  'Header',
  'Footer',
  'PostCard',
  'Pagination',
  'SearchModal',
];

const INJECTED_ROUTES = [
  {
    key: 'home',
    pattern: '/',
    entrypoint: './src/pages/index.astro',
    localCandidates: ['index.astro', 'index.md', 'index.mdx', 'index.html'],
  },
  {
    key: 'notFound',
    pattern: '/404',
    entrypoint: './src/pages/404.astro',
    localCandidates: ['404.astro', '404.md', '404.mdx', '404.html'],
  },
  {
    key: 'about',
    pattern: '/about',
    entrypoint: './src/pages/about.astro',
    localCandidates: [
      'about.astro',
      'about.md',
      'about.mdx',
      'about/index.astro',
      'about/index.md',
      'about/index.mdx',
    ],
  },
  {
    key: 'archive',
    pattern: '/archive',
    entrypoint: './src/pages/archive.astro',
    localCandidates: [
      'archive.astro',
      'archive.md',
      'archive.mdx',
      'archive/index.astro',
      'archive/index.md',
      'archive/index.mdx',
    ],
  },
  {
    key: 'blog',
    pattern: '/blog',
    entrypoint: './src/pages/blog/index.astro',
    localCandidates: [
      'blog.astro',
      'blog/index.astro',
      'blog/index.md',
      'blog/index.mdx',
    ],
  },
  {
    key: 'blogPost',
    pattern: '/blog/[...slug]',
    entrypoint: './src/pages/blog/[...slug].astro',
    localCandidates: ['blog/[...slug].astro', 'blog/[slug].astro'],
  },
  {
    key: 'page',
    pattern: '/page/[page]',
    entrypoint: './src/pages/page/[page].astro',
    localCandidates: ['page/[page].astro', 'page/[...page].astro'],
  },
  {
    key: 'tags',
    pattern: '/tags',
    entrypoint: './src/pages/tags/index.astro',
    localCandidates: [
      'tags.astro',
      'tags/index.astro',
      'tags/index.md',
      'tags/index.mdx',
    ],
  },
  {
    key: 'tag',
    pattern: '/tags/[tag]',
    entrypoint: './src/pages/tags/[tag].astro',
    localCandidates: ['tags/[tag].astro', 'tags/[...tag].astro'],
  },
  {
    key: 'rss',
    pattern: '/rss.xml',
    entrypoint: './src/pages/rss.xml.ts',
    localCandidates: ['rss.xml.ts', 'rss.xml.js', 'rss.xml.mjs'],
  },
  {
    key: 'search',
    pattern: '/search.json',
    entrypoint: './src/pages/search.json.ts',
    localCandidates: ['search.json.ts', 'search.json.js', 'search.json.mjs'],
  },
];

function findUserConstsFile(srcDirPath) {
  for (const ext of ['ts', 'js', 'mjs']) {
    const candidate = path.join(srcDirPath, `consts.${ext}`);
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

function findConflictingLocalPage(pagesDirPath, candidates) {
  for (const rel of candidates) {
    if (fs.existsSync(path.join(pagesDirPath, rel))) {
      return rel;
    }
  }
  return null;
}

function createAkiraVitePlugin({ rootPath, userConstsPath, siteOptions, components }) {
  const componentMap = new Map();
  for (const name of OVERRIDABLE_COMPONENTS) {
    const override = components?.[name];
    if (typeof override === 'string' && override.trim()) {
      componentMap.set(
        `${COMPONENT_VIRTUAL_PREFIX}${name}`,
        path.isAbsolute(override) ? override : path.resolve(rootPath, override)
      );
    } else {
      componentMap.set(
        `${COMPONENT_VIRTUAL_PREFIX}${name}`,
        fileURLToPath(new URL(`./src/components/${name}.astro`, import.meta.url))
      );
    }
  }

  return {
    name: `${PACKAGE_NAME}:virtual`,
    resolveId(id) {
      if (id === VIRTUAL_CONFIG_ID) return RESOLVED_CONFIG_ID;
      if (id === VIRTUAL_USER_CONSTS_ID) return RESOLVED_USER_CONSTS_ID;
      if (componentMap.has(id)) return componentMap.get(id);
      return null;
    },
    load(id) {
      if (id === RESOLVED_CONFIG_ID) {
        return `export default ${JSON.stringify(siteOptions)};`;
      }
      if (id === RESOLVED_USER_CONSTS_ID) {
        if (userConstsPath) {
          return `import * as userConsts from ${JSON.stringify(userConstsPath)};\nexport default userConsts;\n`;
        }
        return 'export default {};';
      }
      return null;
    },
  };
}

const require = createRequire(import.meta.url);
const ASSETS_DIR_PATH = fileURLToPath(new URL('./assets', import.meta.url));
const ASSETS_MOUNT_PREFIX = '/_akira/';
const HETI_ADDON_ROUTE = '/_akira/js/heti-addon.min.js';

function resolveHetiAddonPath() {
  try {
    return require.resolve('heti/umd/heti-addon.min.js');
  } catch {
    return null;
  }
}

const HETI_ADDON_PATH = resolveHetiAddonPath();

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.svg': 'image/svg+xml',
};

/**
 * Akira-Astro integration.
 * Injects theme routes, styles, scripts, and virtual config/component modules.
 *
 * @param {import('./index.d.ts').AkiraOptions} [options]
 * @returns {import('astro').AstroIntegration}
 */
export function akira(options = {}) {
  const { components = {}, routes = {}, ...siteOptions } = options ?? {};

  return {
    name: PACKAGE_NAME,
    hooks: {
      'astro:config:setup': ({
        config,
        updateConfig,
        injectRoute,
        addWatchFile,
        logger,
      }) => {
        const rootPath = fileURLToPath(config.root);
        const srcDirPath = config.srcDir
          ? fileURLToPath(config.srcDir)
          : path.join(rootPath, 'src');
        const pagesDirPath = path.join(srcDirPath, 'pages');

        const userConstsPath = findUserConstsFile(srcDirPath);
        if (userConstsPath) {
          addWatchFile(userConstsPath);
        }

        const vitePlugin = createAkiraVitePlugin({
          rootPath,
          userConstsPath,
          siteOptions,
          components,
        });

        const existingThemes = config.markdown?.shikiConfig?.themes;
        const hasCustomThemes =
          existingThemes && Object.keys(existingThemes).length > 0;

        const configPatch = {
          vite: {
            ssr: {
              noExternal: [PACKAGE_NAME],
            },
            plugins: [vitePlugin],
          },
        };

        if (!hasCustomThemes) {
          configPatch.markdown = {
            shikiConfig: {
              themes: {
                light: 'github-light',
                dark: 'github-dark',
              },
              wrap: false,
            },
          };
        }

        updateConfig(configPatch);

        for (const route of INJECTED_ROUTES) {
          if (routes[route.key] === false) {
            continue;
          }
          const conflict = findConflictingLocalPage(
            pagesDirPath,
            route.localCandidates
          );
          if (conflict) {
            logger.info(
              `Skipping route "${route.pattern}" because local page "src/pages/${conflict}" exists.`
            );
            continue;
          }
          injectRoute({
            pattern: route.pattern,
            entrypoint: new URL(route.entrypoint, import.meta.url),
          });
        }
      },

      'astro:config:done': ({ injectTypes }) => {
        if (typeof injectTypes === 'function') {
          injectTypes({
            filename: 'types.d.ts',
            content: [
              `declare module 'virtual:akira/config' {`,
              `  import type { AkiraSiteOptions } from '${PACKAGE_NAME}';`,
              `  const config: AkiraSiteOptions;`,
              `  export default config;`,
              `}`,
              `declare module 'virtual:akira/user-consts' {`,
              `  const userConsts: Record<string, any>;`,
              `  export default userConsts;`,
              `}`,
              `declare module 'virtual:akira/components/*' {`,
              `  const Component: any;`,
              `  export default Component;`,
              `}`,
            ].join('\n'),
          });
        }
      },

      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const urlPath = (req.url || '').split('?')[0];
          if (urlPath === HETI_ADDON_ROUTE && HETI_ADDON_PATH) {
            res.setHeader('Content-Type', MIME_TYPES['.js']);
            fs.createReadStream(HETI_ADDON_PATH).pipe(res);
            return;
          }
          if (!urlPath.startsWith(ASSETS_MOUNT_PREFIX)) {
            return next();
          }
          let relPath;
          try {
            relPath = decodeURIComponent(
              urlPath.slice(ASSETS_MOUNT_PREFIX.length)
            );
          } catch {
            return next();
          }
          const resolved = path.resolve(ASSETS_DIR_PATH, relPath);
          if (
            !resolved.startsWith(ASSETS_DIR_PATH + path.sep) ||
            !fs.existsSync(resolved) ||
            !fs.statSync(resolved).isFile()
          ) {
            return next();
          }
          const ext = path.extname(resolved).toLowerCase();
          res.setHeader(
            'Content-Type',
            MIME_TYPES[ext] || 'application/octet-stream'
          );
          fs.createReadStream(resolved).pipe(res);
        });
      },

      'astro:build:done': ({ dir }) => {
        const targetDir = path.join(fileURLToPath(dir), '_akira');
        fs.cpSync(ASSETS_DIR_PATH, targetDir, { recursive: true });
        if (HETI_ADDON_PATH) {
          const targetHeti = path.join(targetDir, 'js', 'heti-addon.min.js');
          fs.mkdirSync(path.dirname(targetHeti), { recursive: true });
          fs.copyFileSync(HETI_ADDON_PATH, targetHeti);
        }
      },
    },
  };
}

export default akira;
