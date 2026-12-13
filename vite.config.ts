import { defineConfig } from 'vite';
import monkey from 'vite-plugin-monkey';
import pkg from './package.json';

export default defineConfig({
  plugins: [
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'WaniKani Katsuyou',
        namespace: 'https://github.com/alexdev-at/wanikani-katsuyou',
        version: pkg.version,
        description: pkg.description,
        author: 'Alexander Kiefer',
        license: pkg.license,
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
