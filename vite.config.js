import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Keep the public player URL stable across builds and serve a single seekable MP4.
const christmasMovie = Buffer.concat(['aa', 'ab', 'ac'].map(ext =>
  readFileSync(new URL('./media/christmas-eve-20261224.' + ext, import.meta.url))
));
if (createHash('sha256').update(christmasMovie).digest('hex') !== 'fec1cdc52065b4f13152bf71d281c9d10c63b8ad2c918529fcb5fa0db1569c75') {
  throw new Error('Incomplete Christmas Eve video');
}
const movieAsset = {
  name: 'christmas-eve-video',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'events/christmas-eve-20261224.mp4', source: christmasMovie });
  }
};
export default defineConfig({ plugins: [react(), movieAsset], base: '/group-activity-archive/' });