import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';

export default defineConfig({
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'WaniKani Katsuyou',
        namespace: 'https://github.com/your-username/wanikani-katsuyou',
        version: '0.1.0',
        description:
          'Built-in conjugation tables for verbs, adjectives, and する-verbs on WaniKani.',
        author: 'Alexander Kiefer',
        license: 'AGPL-3.0-only',
        match: ['https://www.wanikani.com/*'],
        require: [
          'https://greasyfork.org/scripts/430565-wanikani-item-info-injector/code/WaniKani%20Item%20Info%20Injector.user.js',
        ],
        grant: 'none',
      },
      build: {
        fileName: 'wanikani-katsuyou.user.js',
      },
    }),
  ],
  build: {
    outDir: 'dist',
    minify: false,
  },
});
