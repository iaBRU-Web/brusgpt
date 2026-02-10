import { defineConfig } from 'vite'

export default defineConfig({
  // Root directory is current directory
  root: '.',
  
  // Build settings
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: undefined
      }
    }
  },
  
  // Development server settings
  server: {
    port: 3000,
    open: true,
    cors: true
  },
  
  // Preview server settings
  preview: {
    port: 4173,
    open: true
  },
  
  // Environment variables
  envPrefix: 'VITE_',
  
  // Define global constants (optional)
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0')
  }
})
