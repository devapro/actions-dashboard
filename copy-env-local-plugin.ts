import { Plugin } from 'vite';
import { promises as fs } from 'fs';
import path from 'path';

export default function copyEnvLocal(): Plugin {
  return {
    name: 'copy-env-local',
    apply: 'build',
    async closeBundle() {
      const src = path.resolve(__dirname, '.env.local');
      const dest = path.resolve(__dirname, 'dist', '.env.local');
      try {
        await fs.copyFile(src, dest);
        // eslint-disable-next-line no-console
        console.log(`Copied .env.local to dist/.env.local`);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.warn(`Could not copy .env.local: ${err}`);
      }
    },
  };
}
