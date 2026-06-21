'use strict';

// A tiny stand-in for a "build" step so the CI build job has something to run.
// In a real app this might bundle/transpile; here we just emit a manifest.
const fs = require('node:fs');
const path = require('node:path');

const distDir = path.join(__dirname, '..', 'dist');
fs.mkdirSync(distDir, { recursive: true });

const manifest = {
  builtAt: new Date().toISOString(),
  version: process.env.APP_VERSION || 'dev',
  commit: process.env.GIT_COMMIT || 'unknown',
};

fs.writeFileSync(
  path.join(distDir, 'manifest.json'),
  JSON.stringify(manifest, null, 2)
);

// eslint-disable-next-line no-console
console.log('Build complete:', manifest);
