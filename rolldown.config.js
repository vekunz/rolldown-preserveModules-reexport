import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'src/index.js',
  output: {
    cleanDir: true,

    format: 'esm',
    dir: 'dist',
    preserveModules: true,
    preserveModulesRoot: 'src',
    exports: 'named',
    entryFileNames: '[name].js'
  }
});
