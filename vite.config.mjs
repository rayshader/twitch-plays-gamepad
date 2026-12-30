import {defineConfig} from 'vite';
import {fileURLToPath, URL} from 'node:url';

const components = {
  gui: {styles: 'GUIStyles', template: 'GUITemplate'},
  joystick: {styles: 'JOYSTICKStyles', template: 'JOYSTICKTemplate'},
  telemetry: {styles: 'TELEMETRYStyles', template: 'TELEMETRYTemplate'}
};

function componentTemplates() {
  return {
    name: 'component-templates',
    enforce: 'pre',
    resolveId(source) {
      const match = /^\.\/(gui|joystick|telemetry)-template$/.exec(source);

      return match ? `\0component-template:${match[1]}` : null;
    },
    load(id) {
      const match = /^\0component-template:(gui|joystick|telemetry)$/.exec(id);

      if (!match) {
        return null;
      }
      const component = match[1];
      const names = components[component];

      return `
import styles from "/src/${component}.css?inline";
import template from "/src/${component}.html?raw";
export {styles as ${names.styles}, template as ${names.template}};
`;
    }
  };
}

export default defineConfig({
  plugins: [componentTemplates()],
  resolve: {
    extensions: ['.ts', '.mts', '.js', '.mjs', '.jsx', '.tsx', '.json']
  },
  build: {
    outDir: '.',
    emptyOutDir: false,
    minify: 'terser',
    lib: {
      entry: fileURLToPath(new URL('./src/main.ts', import.meta.url)),
      name: 'TwitchPlaysGamepad',
      formats: ['iife'],
      fileName: () => 'plugin.js'
    }
  }
});
