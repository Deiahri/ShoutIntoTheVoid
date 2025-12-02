import { defineConfig } from 'vitest/config';

export default defineConfig({
  'test': {
    'globals': true,
    'setupFiles': './vitest.setup.ts',
    'bail': 1,
    'environment': 'node'
  }
});
