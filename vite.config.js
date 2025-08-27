const { defineConfig, splitVendorChunkPlugin } = require("vite");
const react = require("@vitejs/plugin-react-swc");
const cssCompilerTools = require("vite-plugin-postcss-tools")

module.exports = defineConfig({
  plugins: [react(), splitVendorChunkPlugin(), cssCompilerTools()],
  server:{
    open: true,
    host: true,
  },
  hmr: {
      overlay: false,
  }
});
