// vite.config.ts
import { defineConfig } from "file:///Users/yann510/github/ha-component-kit/node_modules/vite/dist/node/index.js";
import react from "file:///Users/yann510/github/ha-component-kit/node_modules/@vitejs/plugin-react/dist/index.mjs";
import EsLint from "file:///Users/yann510/github/ha-component-kit/node_modules/vite-plugin-linter/dist/index.js";
import tsconfigPaths from "file:///Users/yann510/github/ha-component-kit/node_modules/vite-tsconfig-paths/dist/index.mjs";

// package.json
var package_default = {
  name: "@hakit/components",
  type: "module",
  version: "3.0.3",
  private: false,
  keywords: [
    "react",
    "homeassistant",
    "home-assistant",
    "home-automation",
    "socket",
    "component",
    "library",
    "api",
    "ha-component-kit",
    "hakit/core",
    "hakit/components",
    "dashboard",
    "custom"
  ],
  engines: {
    npm: ">=7.0.0",
    node: ">=16.0.0"
  },
  description: "A series of components to work with @hakit/core",
  main: "./dist/hakit-components.cjs.cjs",
  module: "./dist/hakit-components.es.js",
  types: "./dist/types/index.d.ts",
  exports: {
    ".": {
      import: "./dist/hakit-components.es.js",
      require: "./dist/hakit-components.cjs.cjs",
      types: "./dist/types/index.d.ts"
    }
  },
  author: "Shannon Hochkins <mail@shannonhochkins.com>",
  license: "ISC",
  files: [
    "dist",
    "README.md",
    "package.json",
    "LICENCE.md"
  ],
  repository: {
    type: "git",
    url: "git+https://github.com/shannonhochkins/ha-component-kit",
    directory: "packages/components"
  },
  bugs: {
    url: "https://github.com/shannonhochkins/ha-component-kit/issues"
  },
  homepage: "https://shannonhochkins.github.io/ha-component-kit#readme",
  funding: "https://github.com/shannonhochkins/ha-component-kit?sponsor=1",
  scripts: {
    dev: "vite",
    "type-check": "tsc --noEmit",
    prebuild: "rm -rf ./dist && npm run lint && npm run prettier",
    build: "NODE_ENV=production vite build",
    postbuild: "npm run type-check",
    "watch:build": "NODE_ENV=production vite build --watch",
    lint: "eslint src --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    prettier: 'prettier "src/**/*.{ts,tsx}" --write && git status',
    prerelease: "npm run build",
    release: "npm publish --access public",
    test: "NODE_ENV=test jest --rootDir=src"
  },
  peerDependencies: {
    "@emotion/react": ">=10.x",
    "@emotion/styled": ">=10.x",
    "@fullcalendar/react": "^6.1.9",
    "@hakit/core": "^3.0.3",
    "@use-gesture/react": ">=10.x",
    autolinker: ">=4.x",
    "framer-motion": ">=10.x",
    fullcalendar: "^6.1.9",
    "hls.js": "^1.4.12",
    lodash: ">=4.x",
    react: ">=16.x",
    "react-dom": ">=16.x",
    "react-error-boundary": "^4.x",
    "react-resize-detector": "^9.1.0",
    "react-thermostat": "^2.x.x",
    "react-use": ">=17.x",
    "use-long-press": ">=3.2.0",
    "use-debounce": ">=9.x"
  },
  devDependencies: {
    "@emotion/babel-plugin": "^11.x",
    "vite-plugin-svgr": "^3.2.0"
  }
};

// vite.config.ts
import path from "path";
import dts from "file:///Users/yann510/github/ha-component-kit/node_modules/vite-plugin-dts/dist/index.mjs";
import svgr from "file:///Users/yann510/github/ha-component-kit/node_modules/vite-plugin-svgr/dist/index.js";
var __vite_injected_original_dirname = "/Users/yann510/github/ha-component-kit/packages/components";
var { EsLinter, linterPlugin } = EsLint;
var vite_config_default = defineConfig((configEnv) => {
  return {
    build: {
      target: "es2020",
      lib: {
        entry: path.resolve(__vite_injected_original_dirname, "src/index.ts"),
        name: "hakit-components",
        formats: ["es", "cjs"],
        fileName: (format) => `hakit-components.${format}.${format === "cjs" ? "cjs" : "js"}`
      },
      rollupOptions: {
        external: [
          ...Object.keys(package_default.peerDependencies),
          "react/jsx-runtime",
          "react-is",
          "@hakit/core",
          "@iconify/react",
          "@emotion/sheet",
          "@emotion/cache",
          "@emotion/serialize",
          "@emotion/utils",
          "@fullcalendar/core",
          "@fullcalendar/daygrid",
          "@fullcalendar/interaction",
          "@fullcalendar/list"
        ],
        output: {
          globals: {
            react: "React",
            "react-thermostat": "react-thermostat",
            "react-dom": "ReactDOM",
            "react/jsx-runtime": "react/jsx-runtime",
            "@hakit/core": "@hakit/core",
            "lodash": "lodash",
            "react-is": "react-is",
            "@iconify/react": "@iconify/react",
            "framer-motion": "framer-motion",
            "react-use": "react-use",
            "@emotion/styled": "@emotion/styled",
            "@emotion/react": "@emotion/react",
            "@use-gesture/react": "@use-gesture/react",
            "@emotion/sheet": "@emotion/sheet",
            "@emotion/cache": "@emotion/cache",
            "@emotion/serialize": "@emotion/serialize",
            "@emotion/utils": "@emotion/utils",
            "react-resize-detector": "react-resize-detector",
            "@fullcalendar/react": "@fullcalendar/react",
            "fullcalendar": "fullcalendar",
            "@fullcalendar/core": "@fullcalendar/core",
            "@fullcalendar/daygrid": "@fullcalendar/daygrid",
            "@fullcalendar/interaction": "@fullcalendar/interaction",
            "@fullcalendar/list": "@fullcalendar/list",
            "autolinker": "autolinker",
            "use-long-press": "use-long-press"
          }
        }
      },
      sourcemap: true,
      minify: true
    },
    plugins: [
      tsconfigPaths({
        root: path.resolve(__vite_injected_original_dirname, "./")
      }),
      react({
        jsxImportSource: "@emotion/react",
        babel: {
          plugins: ["@emotion/babel-plugin"]
        }
      }),
      svgr(),
      linterPlugin({
        include: ["./src}/**/*.{ts,tsx}"],
        linters: [new EsLinter({ configEnv })]
      }),
      dts({
        rollupTypes: false,
        root: path.resolve(__vite_injected_original_dirname, "./"),
        outDir: path.resolve(__vite_injected_original_dirname, "./dist/types"),
        include: [path.resolve(__vite_injected_original_dirname, "./src")],
        exclude: ["node_modules/**", "framer-motion"],
        clearPureImport: true,
        copyDtsFiles: true,
        insertTypesEntry: false,
        aliasesExclude: ["@hakit/core"],
        beforeWriteFile: (filePath, content) => {
          const base = path.resolve(__vite_injected_original_dirname, "./dist/types/packages/components/src");
          const replace = path.resolve(__vite_injected_original_dirname, "./dist/types");
          if (filePath.includes("test.d.ts"))
            return false;
          if (filePath.includes("stories.d.ts"))
            return false;
          if (filePath.includes("src/index.d.ts")) {
            content = `/// <reference path="./.d.ts" />
${content}`;
          }
          return {
            filePath: filePath.replace(base, replace),
            content
          };
        }
      })
    ]
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiLCAicGFja2FnZS5qc29uIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL3lhbm41MTAvZ2l0aHViL2hhLWNvbXBvbmVudC1raXQvcGFja2FnZXMvY29tcG9uZW50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL3lhbm41MTAvZ2l0aHViL2hhLWNvbXBvbmVudC1raXQvcGFja2FnZXMvY29tcG9uZW50cy92aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMveWFubjUxMC9naXRodWIvaGEtY29tcG9uZW50LWtpdC9wYWNrYWdlcy9jb21wb25lbnRzL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSc7XG5pbXBvcnQgcmVhY3QgZnJvbSAnQHZpdGVqcy9wbHVnaW4tcmVhY3QnO1xuaW1wb3J0IEVzTGludCBmcm9tICd2aXRlLXBsdWdpbi1saW50ZXInO1xuaW1wb3J0IHRzY29uZmlnUGF0aHMgZnJvbSAndml0ZS10c2NvbmZpZy1wYXRocyc7XG5pbXBvcnQgcGFja2FnZUpzb24gZnJvbSAnLi9wYWNrYWdlLmpzb24nO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5jb25zdCB7IEVzTGludGVyLCBsaW50ZXJQbHVnaW4gfSA9IEVzTGludDtcbmltcG9ydCBkdHMgZnJvbSAndml0ZS1wbHVnaW4tZHRzJztcbmltcG9ydCBzdmdyIGZyb20gXCJ2aXRlLXBsdWdpbi1zdmdyXCI7XG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKGNvbmZpZ0VudiA9PiB7XG4gIHJldHVybiB7XG4gICAgYnVpbGQ6IHtcbiAgICAgIHRhcmdldDogJ2VzMjAyMCcsXG4gICAgICBsaWI6IHtcbiAgICAgICAgZW50cnk6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICdzcmMvaW5kZXgudHMnKSxcbiAgICAgICAgbmFtZTogJ2hha2l0LWNvbXBvbmVudHMnLFxuICAgICAgICBmb3JtYXRzOiBbJ2VzJywgJ2NqcyddLFxuICAgICAgICBmaWxlTmFtZTogKGZvcm1hdCkgPT4gYGhha2l0LWNvbXBvbmVudHMuJHtmb3JtYXR9LiR7Zm9ybWF0ID09PSAnY2pzJyA/ICdjanMnIDogJ2pzJ31gLFxuICAgICAgfSxcbiAgICAgIHJvbGx1cE9wdGlvbnM6IHtcbiAgICAgICAgZXh0ZXJuYWw6W1xuICAgICAgICAgIC4uLk9iamVjdC5rZXlzKHBhY2thZ2VKc29uLnBlZXJEZXBlbmRlbmNpZXMpLFxuICAgICAgICAgICdyZWFjdC9qc3gtcnVudGltZScsXG4gICAgICAgICAgJ3JlYWN0LWlzJyxcbiAgICAgICAgICAnQGhha2l0L2NvcmUnLFxuICAgICAgICAgICdAaWNvbmlmeS9yZWFjdCcsXG4gICAgICAgICAgJ0BlbW90aW9uL3NoZWV0JyxcbiAgICAgICAgICAnQGVtb3Rpb24vY2FjaGUnLFxuICAgICAgICAgICdAZW1vdGlvbi9zZXJpYWxpemUnLFxuICAgICAgICAgICdAZW1vdGlvbi91dGlscycsXG4gICAgICAgICAgXCJAZnVsbGNhbGVuZGFyL2NvcmVcIixcbiAgICAgICAgICBcIkBmdWxsY2FsZW5kYXIvZGF5Z3JpZFwiLFxuICAgICAgICAgIFwiQGZ1bGxjYWxlbmRhci9pbnRlcmFjdGlvblwiLFxuICAgICAgICAgIFwiQGZ1bGxjYWxlbmRhci9saXN0XCIsXG4gICAgICAgIF0sXG4gICAgICAgIG91dHB1dDoge1xuICAgICAgICAgIGdsb2JhbHM6IHtcbiAgICAgICAgICAgIHJlYWN0OiAnUmVhY3QnLFxuICAgICAgICAgICAgJ3JlYWN0LXRoZXJtb3N0YXQnOiAncmVhY3QtdGhlcm1vc3RhdCcsXG4gICAgICAgICAgICAncmVhY3QtZG9tJzogJ1JlYWN0RE9NJyxcbiAgICAgICAgICAgICdyZWFjdC9qc3gtcnVudGltZSc6ICdyZWFjdC9qc3gtcnVudGltZScsXG4gICAgICAgICAgICAnQGhha2l0L2NvcmUnOiAnQGhha2l0L2NvcmUnLFxuICAgICAgICAgICAgJ2xvZGFzaCc6ICdsb2Rhc2gnLFxuICAgICAgICAgICAgJ3JlYWN0LWlzJzogJ3JlYWN0LWlzJyxcbiAgICAgICAgICAgICdAaWNvbmlmeS9yZWFjdCc6ICdAaWNvbmlmeS9yZWFjdCcsXG4gICAgICAgICAgICAnZnJhbWVyLW1vdGlvbic6ICdmcmFtZXItbW90aW9uJyxcbiAgICAgICAgICAgICdyZWFjdC11c2UnOiAncmVhY3QtdXNlJyxcbiAgICAgICAgICAgICdAZW1vdGlvbi9zdHlsZWQnOiAnQGVtb3Rpb24vc3R5bGVkJyxcbiAgICAgICAgICAgICdAZW1vdGlvbi9yZWFjdCc6ICdAZW1vdGlvbi9yZWFjdCcsXG4gICAgICAgICAgICBcIkB1c2UtZ2VzdHVyZS9yZWFjdFwiOiBcIkB1c2UtZ2VzdHVyZS9yZWFjdFwiLFxuICAgICAgICAgICAgJ0BlbW90aW9uL3NoZWV0JzogJ0BlbW90aW9uL3NoZWV0JyxcbiAgICAgICAgICAgICdAZW1vdGlvbi9jYWNoZSc6ICdAZW1vdGlvbi9jYWNoZScsXG4gICAgICAgICAgICAnQGVtb3Rpb24vc2VyaWFsaXplJzogJ0BlbW90aW9uL3NlcmlhbGl6ZScsXG4gICAgICAgICAgICAnQGVtb3Rpb24vdXRpbHMnOiAnQGVtb3Rpb24vdXRpbHMnLFxuICAgICAgICAgICAgXCJyZWFjdC1yZXNpemUtZGV0ZWN0b3JcIjogXCJyZWFjdC1yZXNpemUtZGV0ZWN0b3JcIixcbiAgICAgICAgICAgIFwiQGZ1bGxjYWxlbmRhci9yZWFjdFwiOiBcIkBmdWxsY2FsZW5kYXIvcmVhY3RcIixcbiAgICAgICAgICAgIFwiZnVsbGNhbGVuZGFyXCI6IFwiZnVsbGNhbGVuZGFyXCIsXG4gICAgICAgICAgICBcIkBmdWxsY2FsZW5kYXIvY29yZVwiOiBcIkBmdWxsY2FsZW5kYXIvY29yZVwiLFxuICAgICAgICAgICAgXCJAZnVsbGNhbGVuZGFyL2RheWdyaWRcIjogXCJAZnVsbGNhbGVuZGFyL2RheWdyaWRcIixcbiAgICAgICAgICAgIFwiQGZ1bGxjYWxlbmRhci9pbnRlcmFjdGlvblwiOiBcIkBmdWxsY2FsZW5kYXIvaW50ZXJhY3Rpb25cIixcbiAgICAgICAgICAgIFwiQGZ1bGxjYWxlbmRhci9saXN0XCI6IFwiQGZ1bGxjYWxlbmRhci9saXN0XCIsXG4gICAgICAgICAgICAnYXV0b2xpbmtlcic6ICdhdXRvbGlua2VyJyxcbiAgICAgICAgICAgICd1c2UtbG9uZy1wcmVzcyc6ICd1c2UtbG9uZy1wcmVzcycsXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgc291cmNlbWFwOiB0cnVlLFxuICAgICAgbWluaWZ5OiB0cnVlLFxuICAgIH0sXG4gICAgcGx1Z2luczogW1xuICAgICAgdHNjb25maWdQYXRocyh7XG4gICAgICAgIHJvb3Q6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuLycpXG4gICAgICB9KSxcbiAgICAgIHJlYWN0KHtcbiAgICAgICAganN4SW1wb3J0U291cmNlOiAnQGVtb3Rpb24vcmVhY3QnLFxuICAgICAgICBiYWJlbDoge1xuICAgICAgICAgIHBsdWdpbnM6IFsnQGVtb3Rpb24vYmFiZWwtcGx1Z2luJ10sXG4gICAgICAgIH0sXG4gICAgICB9KSxcbiAgICAgIHN2Z3IoKSxcbiAgICAgIGxpbnRlclBsdWdpbih7XG4gICAgICAgIGluY2x1ZGU6IFsnLi9zcmN9LyoqLyoue3RzLHRzeH0nXSxcbiAgICAgICAgbGludGVyczogW25ldyBFc0xpbnRlcih7IGNvbmZpZ0VudiB9KV0sXG4gICAgICB9KSxcbiAgICAgIGR0cyh7XG4gICAgICAgIHJvbGx1cFR5cGVzOiBmYWxzZSxcbiAgICAgICAgcm9vdDogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vJyksXG4gICAgICAgIG91dERpcjogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vZGlzdC90eXBlcycpLFxuICAgICAgICBpbmNsdWRlOiBbcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vc3JjJyldLFxuICAgICAgICBleGNsdWRlOiBbJ25vZGVfbW9kdWxlcy8qKicsICdmcmFtZXItbW90aW9uJ10sXG4gICAgICAgIGNsZWFyUHVyZUltcG9ydDogdHJ1ZSxcbiAgICAgICAgY29weUR0c0ZpbGVzOiB0cnVlLFxuICAgICAgICBpbnNlcnRUeXBlc0VudHJ5OiBmYWxzZSxcbiAgICAgICAgYWxpYXNlc0V4Y2x1ZGU6IFsnQGhha2l0L2NvcmUnXSxcbiAgICAgICAgYmVmb3JlV3JpdGVGaWxlOiAoZmlsZVBhdGgsIGNvbnRlbnQpID0+IHtcbiAgICAgICAgICBjb25zdCBiYXNlID0gcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4vZGlzdC90eXBlcy9wYWNrYWdlcy9jb21wb25lbnRzL3NyYycpO1xuICAgICAgICAgIGNvbnN0IHJlcGxhY2UgPSBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9kaXN0L3R5cGVzJyk7XG4gICAgICAgICAgaWYgKGZpbGVQYXRoLmluY2x1ZGVzKCd0ZXN0LmQudHMnKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgIGlmIChmaWxlUGF0aC5pbmNsdWRlcygnc3Rvcmllcy5kLnRzJykpIHJldHVybiBmYWxzZTtcbiAgICAgICAgICBpZiAoZmlsZVBhdGguaW5jbHVkZXMoJ3NyYy9pbmRleC5kLnRzJykpIHtcbiAgICAgICAgICAgIGNvbnRlbnQgPSBgLy8vIDxyZWZlcmVuY2UgcGF0aD1cIi4vLmQudHNcIiAvPlxuJHtjb250ZW50fWBcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIGZpbGVQYXRoOiBmaWxlUGF0aC5yZXBsYWNlKGJhc2UsIHJlcGxhY2UpLFxuICAgICAgICAgICAgY29udGVudCxcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICB9KVxuICAgIF0sXG4gIH1cbn0pO1xuIiwgIntcbiAgXCJuYW1lXCI6IFwiQGhha2l0L2NvbXBvbmVudHNcIixcbiAgXCJ0eXBlXCI6IFwibW9kdWxlXCIsXG4gIFwidmVyc2lvblwiOiBcIjMuMC4zXCIsXG4gIFwicHJpdmF0ZVwiOiBmYWxzZSxcbiAgXCJrZXl3b3Jkc1wiOiBbXG4gICAgXCJyZWFjdFwiLFxuICAgIFwiaG9tZWFzc2lzdGFudFwiLFxuICAgIFwiaG9tZS1hc3Npc3RhbnRcIixcbiAgICBcImhvbWUtYXV0b21hdGlvblwiLFxuICAgIFwic29ja2V0XCIsXG4gICAgXCJjb21wb25lbnRcIixcbiAgICBcImxpYnJhcnlcIixcbiAgICBcImFwaVwiLFxuICAgIFwiaGEtY29tcG9uZW50LWtpdFwiLFxuICAgIFwiaGFraXQvY29yZVwiLFxuICAgIFwiaGFraXQvY29tcG9uZW50c1wiLFxuICAgIFwiZGFzaGJvYXJkXCIsXG4gICAgXCJjdXN0b21cIlxuICBdLFxuICBcImVuZ2luZXNcIjoge1xuICAgIFwibnBtXCI6IFwiPj03LjAuMFwiLFxuICAgIFwibm9kZVwiOiBcIj49MTYuMC4wXCJcbiAgfSxcbiAgXCJkZXNjcmlwdGlvblwiOiBcIkEgc2VyaWVzIG9mIGNvbXBvbmVudHMgdG8gd29yayB3aXRoIEBoYWtpdC9jb3JlXCIsXG4gIFwibWFpblwiOiBcIi4vZGlzdC9oYWtpdC1jb21wb25lbnRzLmNqcy5janNcIixcbiAgXCJtb2R1bGVcIjogXCIuL2Rpc3QvaGFraXQtY29tcG9uZW50cy5lcy5qc1wiLFxuICBcInR5cGVzXCI6IFwiLi9kaXN0L3R5cGVzL2luZGV4LmQudHNcIixcbiAgXCJleHBvcnRzXCI6IHtcbiAgICBcIi5cIjoge1xuICAgICAgXCJpbXBvcnRcIjogXCIuL2Rpc3QvaGFraXQtY29tcG9uZW50cy5lcy5qc1wiLFxuICAgICAgXCJyZXF1aXJlXCI6IFwiLi9kaXN0L2hha2l0LWNvbXBvbmVudHMuY2pzLmNqc1wiLFxuICAgICAgXCJ0eXBlc1wiOiBcIi4vZGlzdC90eXBlcy9pbmRleC5kLnRzXCJcbiAgICB9XG4gIH0sXG4gIFwiYXV0aG9yXCI6IFwiU2hhbm5vbiBIb2Noa2lucyA8bWFpbEBzaGFubm9uaG9jaGtpbnMuY29tPlwiLFxuICBcImxpY2Vuc2VcIjogXCJJU0NcIixcbiAgXCJmaWxlc1wiOiBbXG4gICAgXCJkaXN0XCIsXG4gICAgXCJSRUFETUUubWRcIixcbiAgICBcInBhY2thZ2UuanNvblwiLFxuICAgIFwiTElDRU5DRS5tZFwiXG4gIF0sXG4gIFwicmVwb3NpdG9yeVwiOiB7XG4gICAgXCJ0eXBlXCI6IFwiZ2l0XCIsXG4gICAgXCJ1cmxcIjogXCJnaXQraHR0cHM6Ly9naXRodWIuY29tL3NoYW5ub25ob2Noa2lucy9oYS1jb21wb25lbnQta2l0XCIsXG4gICAgXCJkaXJlY3RvcnlcIjogXCJwYWNrYWdlcy9jb21wb25lbnRzXCJcbiAgfSxcbiAgXCJidWdzXCI6IHtcbiAgICBcInVybFwiOiBcImh0dHBzOi8vZ2l0aHViLmNvbS9zaGFubm9uaG9jaGtpbnMvaGEtY29tcG9uZW50LWtpdC9pc3N1ZXNcIlxuICB9LFxuICBcImhvbWVwYWdlXCI6IFwiaHR0cHM6Ly9zaGFubm9uaG9jaGtpbnMuZ2l0aHViLmlvL2hhLWNvbXBvbmVudC1raXQjcmVhZG1lXCIsXG4gIFwiZnVuZGluZ1wiOiBcImh0dHBzOi8vZ2l0aHViLmNvbS9zaGFubm9uaG9jaGtpbnMvaGEtY29tcG9uZW50LWtpdD9zcG9uc29yPTFcIixcbiAgXCJzY3JpcHRzXCI6IHtcbiAgICBcImRldlwiOiBcInZpdGVcIixcbiAgICBcInR5cGUtY2hlY2tcIjogXCJ0c2MgLS1ub0VtaXRcIixcbiAgICBcInByZWJ1aWxkXCI6IFwicm0gLXJmIC4vZGlzdCAmJiBucG0gcnVuIGxpbnQgJiYgbnBtIHJ1biBwcmV0dGllclwiLFxuICAgIFwiYnVpbGRcIjogXCJOT0RFX0VOVj1wcm9kdWN0aW9uIHZpdGUgYnVpbGRcIixcbiAgICBcInBvc3RidWlsZFwiOiBcIm5wbSBydW4gdHlwZS1jaGVja1wiLFxuICAgIFwid2F0Y2g6YnVpbGRcIjogXCJOT0RFX0VOVj1wcm9kdWN0aW9uIHZpdGUgYnVpbGQgLS13YXRjaFwiLFxuICAgIFwibGludFwiOiBcImVzbGludCBzcmMgLS1leHQgdHMsdHN4IC0tcmVwb3J0LXVudXNlZC1kaXNhYmxlLWRpcmVjdGl2ZXMgLS1tYXgtd2FybmluZ3MgMFwiLFxuICAgIFwicHJldHRpZXJcIjogXCJwcmV0dGllciBcXFwic3JjLyoqLyoue3RzLHRzeH1cXFwiIC0td3JpdGUgJiYgZ2l0IHN0YXR1c1wiLFxuICAgIFwicHJlcmVsZWFzZVwiOiBcIm5wbSBydW4gYnVpbGRcIixcbiAgICBcInJlbGVhc2VcIjogXCJucG0gcHVibGlzaCAtLWFjY2VzcyBwdWJsaWNcIixcbiAgICBcInRlc3RcIjogXCJOT0RFX0VOVj10ZXN0IGplc3QgLS1yb290RGlyPXNyY1wiXG4gIH0sXG4gIFwicGVlckRlcGVuZGVuY2llc1wiOiB7XG4gICAgXCJAZW1vdGlvbi9yZWFjdFwiOiBcIj49MTAueFwiLFxuICAgIFwiQGVtb3Rpb24vc3R5bGVkXCI6IFwiPj0xMC54XCIsXG4gICAgXCJAZnVsbGNhbGVuZGFyL3JlYWN0XCI6IFwiXjYuMS45XCIsXG4gICAgXCJAaGFraXQvY29yZVwiOiBcIl4zLjAuM1wiLFxuICAgIFwiQHVzZS1nZXN0dXJlL3JlYWN0XCI6IFwiPj0xMC54XCIsXG4gICAgXCJhdXRvbGlua2VyXCI6IFwiPj00LnhcIixcbiAgICBcImZyYW1lci1tb3Rpb25cIjogXCI+PTEwLnhcIixcbiAgICBcImZ1bGxjYWxlbmRhclwiOiBcIl42LjEuOVwiLFxuICAgIFwiaGxzLmpzXCI6IFwiXjEuNC4xMlwiLFxuICAgIFwibG9kYXNoXCI6IFwiPj00LnhcIixcbiAgICBcInJlYWN0XCI6IFwiPj0xNi54XCIsXG4gICAgXCJyZWFjdC1kb21cIjogXCI+PTE2LnhcIixcbiAgICBcInJlYWN0LWVycm9yLWJvdW5kYXJ5XCI6IFwiXjQueFwiLFxuICAgIFwicmVhY3QtcmVzaXplLWRldGVjdG9yXCI6IFwiXjkuMS4wXCIsXG4gICAgXCJyZWFjdC10aGVybW9zdGF0XCI6IFwiXjIueC54XCIsXG4gICAgXCJyZWFjdC11c2VcIjogXCI+PTE3LnhcIixcbiAgICBcInVzZS1sb25nLXByZXNzXCI6IFwiPj0zLjIuMFwiLFxuICAgIFwidXNlLWRlYm91bmNlXCI6IFwiPj05LnhcIlxuICB9LFxuICBcImRldkRlcGVuZGVuY2llc1wiOiB7XG4gICAgXCJAZW1vdGlvbi9iYWJlbC1wbHVnaW5cIjogXCJeMTEueFwiLFxuICAgIFwidml0ZS1wbHVnaW4tc3ZnclwiOiBcIl4zLjIuMFwiXG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBZ1csU0FBUyxvQkFBb0I7QUFDN1gsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sWUFBWTtBQUNuQixPQUFPLG1CQUFtQjs7O0FDSDFCO0FBQUEsRUFDRSxNQUFRO0FBQUEsRUFDUixNQUFRO0FBQUEsRUFDUixTQUFXO0FBQUEsRUFDWCxTQUFXO0FBQUEsRUFDWCxVQUFZO0FBQUEsSUFDVjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFBQSxFQUNBLFNBQVc7QUFBQSxJQUNULEtBQU87QUFBQSxJQUNQLE1BQVE7QUFBQSxFQUNWO0FBQUEsRUFDQSxhQUFlO0FBQUEsRUFDZixNQUFRO0FBQUEsRUFDUixRQUFVO0FBQUEsRUFDVixPQUFTO0FBQUEsRUFDVCxTQUFXO0FBQUEsSUFDVCxLQUFLO0FBQUEsTUFDSCxRQUFVO0FBQUEsTUFDVixTQUFXO0FBQUEsTUFDWCxPQUFTO0FBQUEsSUFDWDtBQUFBLEVBQ0Y7QUFBQSxFQUNBLFFBQVU7QUFBQSxFQUNWLFNBQVc7QUFBQSxFQUNYLE9BQVM7QUFBQSxJQUNQO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUFBLEVBQ0EsWUFBYztBQUFBLElBQ1osTUFBUTtBQUFBLElBQ1IsS0FBTztBQUFBLElBQ1AsV0FBYTtBQUFBLEVBQ2Y7QUFBQSxFQUNBLE1BQVE7QUFBQSxJQUNOLEtBQU87QUFBQSxFQUNUO0FBQUEsRUFDQSxVQUFZO0FBQUEsRUFDWixTQUFXO0FBQUEsRUFDWCxTQUFXO0FBQUEsSUFDVCxLQUFPO0FBQUEsSUFDUCxjQUFjO0FBQUEsSUFDZCxVQUFZO0FBQUEsSUFDWixPQUFTO0FBQUEsSUFDVCxXQUFhO0FBQUEsSUFDYixlQUFlO0FBQUEsSUFDZixNQUFRO0FBQUEsSUFDUixVQUFZO0FBQUEsSUFDWixZQUFjO0FBQUEsSUFDZCxTQUFXO0FBQUEsSUFDWCxNQUFRO0FBQUEsRUFDVjtBQUFBLEVBQ0Esa0JBQW9CO0FBQUEsSUFDbEIsa0JBQWtCO0FBQUEsSUFDbEIsbUJBQW1CO0FBQUEsSUFDbkIsdUJBQXVCO0FBQUEsSUFDdkIsZUFBZTtBQUFBLElBQ2Ysc0JBQXNCO0FBQUEsSUFDdEIsWUFBYztBQUFBLElBQ2QsaUJBQWlCO0FBQUEsSUFDakIsY0FBZ0I7QUFBQSxJQUNoQixVQUFVO0FBQUEsSUFDVixRQUFVO0FBQUEsSUFDVixPQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYix3QkFBd0I7QUFBQSxJQUN4Qix5QkFBeUI7QUFBQSxJQUN6QixvQkFBb0I7QUFBQSxJQUNwQixhQUFhO0FBQUEsSUFDYixrQkFBa0I7QUFBQSxJQUNsQixnQkFBZ0I7QUFBQSxFQUNsQjtBQUFBLEVBQ0EsaUJBQW1CO0FBQUEsSUFDakIseUJBQXlCO0FBQUEsSUFDekIsb0JBQW9CO0FBQUEsRUFDdEI7QUFDRjs7O0FEckZBLE9BQU8sVUFBVTtBQUVqQixPQUFPLFNBQVM7QUFDaEIsT0FBTyxVQUFVO0FBUmpCLElBQU0sbUNBQW1DO0FBTXpDLElBQU0sRUFBRSxVQUFVLGFBQWEsSUFBSTtBQUluQyxJQUFPLHNCQUFRLGFBQWEsZUFBYTtBQUN2QyxTQUFPO0FBQUEsSUFDTCxPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsTUFDUixLQUFLO0FBQUEsUUFDSCxPQUFPLEtBQUssUUFBUSxrQ0FBVyxjQUFjO0FBQUEsUUFDN0MsTUFBTTtBQUFBLFFBQ04sU0FBUyxDQUFDLE1BQU0sS0FBSztBQUFBLFFBQ3JCLFVBQVUsQ0FBQyxXQUFXLG9CQUFvQixNQUFNLElBQUksV0FBVyxRQUFRLFFBQVEsSUFBSTtBQUFBLE1BQ3JGO0FBQUEsTUFDQSxlQUFlO0FBQUEsUUFDYixVQUFTO0FBQUEsVUFDUCxHQUFHLE9BQU8sS0FBSyxnQkFBWSxnQkFBZ0I7QUFBQSxVQUMzQztBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLFFBQ0EsUUFBUTtBQUFBLFVBQ04sU0FBUztBQUFBLFlBQ1AsT0FBTztBQUFBLFlBQ1Asb0JBQW9CO0FBQUEsWUFDcEIsYUFBYTtBQUFBLFlBQ2IscUJBQXFCO0FBQUEsWUFDckIsZUFBZTtBQUFBLFlBQ2YsVUFBVTtBQUFBLFlBQ1YsWUFBWTtBQUFBLFlBQ1osa0JBQWtCO0FBQUEsWUFDbEIsaUJBQWlCO0FBQUEsWUFDakIsYUFBYTtBQUFBLFlBQ2IsbUJBQW1CO0FBQUEsWUFDbkIsa0JBQWtCO0FBQUEsWUFDbEIsc0JBQXNCO0FBQUEsWUFDdEIsa0JBQWtCO0FBQUEsWUFDbEIsa0JBQWtCO0FBQUEsWUFDbEIsc0JBQXNCO0FBQUEsWUFDdEIsa0JBQWtCO0FBQUEsWUFDbEIseUJBQXlCO0FBQUEsWUFDekIsdUJBQXVCO0FBQUEsWUFDdkIsZ0JBQWdCO0FBQUEsWUFDaEIsc0JBQXNCO0FBQUEsWUFDdEIseUJBQXlCO0FBQUEsWUFDekIsNkJBQTZCO0FBQUEsWUFDN0Isc0JBQXNCO0FBQUEsWUFDdEIsY0FBYztBQUFBLFlBQ2Qsa0JBQWtCO0FBQUEsVUFDcEI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsV0FBVztBQUFBLE1BQ1gsUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBLFNBQVM7QUFBQSxNQUNQLGNBQWM7QUFBQSxRQUNaLE1BQU0sS0FBSyxRQUFRLGtDQUFXLElBQUk7QUFBQSxNQUNwQyxDQUFDO0FBQUEsTUFDRCxNQUFNO0FBQUEsUUFDSixpQkFBaUI7QUFBQSxRQUNqQixPQUFPO0FBQUEsVUFDTCxTQUFTLENBQUMsdUJBQXVCO0FBQUEsUUFDbkM7QUFBQSxNQUNGLENBQUM7QUFBQSxNQUNELEtBQUs7QUFBQSxNQUNMLGFBQWE7QUFBQSxRQUNYLFNBQVMsQ0FBQyxzQkFBc0I7QUFBQSxRQUNoQyxTQUFTLENBQUMsSUFBSSxTQUFTLEVBQUUsVUFBVSxDQUFDLENBQUM7QUFBQSxNQUN2QyxDQUFDO0FBQUEsTUFDRCxJQUFJO0FBQUEsUUFDRixhQUFhO0FBQUEsUUFDYixNQUFNLEtBQUssUUFBUSxrQ0FBVyxJQUFJO0FBQUEsUUFDbEMsUUFBUSxLQUFLLFFBQVEsa0NBQVcsY0FBYztBQUFBLFFBQzlDLFNBQVMsQ0FBQyxLQUFLLFFBQVEsa0NBQVcsT0FBTyxDQUFDO0FBQUEsUUFDMUMsU0FBUyxDQUFDLG1CQUFtQixlQUFlO0FBQUEsUUFDNUMsaUJBQWlCO0FBQUEsUUFDakIsY0FBYztBQUFBLFFBQ2Qsa0JBQWtCO0FBQUEsUUFDbEIsZ0JBQWdCLENBQUMsYUFBYTtBQUFBLFFBQzlCLGlCQUFpQixDQUFDLFVBQVUsWUFBWTtBQUN0QyxnQkFBTSxPQUFPLEtBQUssUUFBUSxrQ0FBVyxzQ0FBc0M7QUFDM0UsZ0JBQU0sVUFBVSxLQUFLLFFBQVEsa0NBQVcsY0FBYztBQUN0RCxjQUFJLFNBQVMsU0FBUyxXQUFXO0FBQUcsbUJBQU87QUFDM0MsY0FBSSxTQUFTLFNBQVMsY0FBYztBQUFHLG1CQUFPO0FBQzlDLGNBQUksU0FBUyxTQUFTLGdCQUFnQixHQUFHO0FBQ3ZDLHNCQUFVO0FBQUEsRUFDcEIsT0FBTztBQUFBLFVBQ0M7QUFDQSxpQkFBTztBQUFBLFlBQ0wsVUFBVSxTQUFTLFFBQVEsTUFBTSxPQUFPO0FBQUEsWUFDeEM7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
