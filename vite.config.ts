import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'
import { resolve } from 'path'
import fs from 'fs'

// 自定义插件：将 public1/ 作为静态根目录服务
function servePublic1() {
  return {
    name: 'serve-public1',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const filePath = resolve(__dirname, 'public1', req.url === '/' ? 'index.html' : req.url.split('?')[0])
        if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          res.setHeader('Access-Control-Allow-Origin', '*')
          const ext = filePath.split('.').pop()
          const mimeTypes = {
            html: 'text/html', css: 'text/css', js: 'application/javascript',
            json: 'application/json', png: 'image/png', jpg: 'image/jpeg',
            svg: 'image/svg+xml', woff2: 'font/woff2', woff: 'font/woff',
            mp3: 'audio/mpeg', wav: 'audio/wav', bin: 'application/octet-stream'
          }
          res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream')
          fs.createReadStream(filePath).pipe(res)
        } else {
          next()
        }
      })
    }
  }
}

export default defineConfig({
  plugins: [
    vue(),
    servePublic1(),
    electron([
      {
        entry: 'desktop/main.ts',
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              external: ['electron', 'NeteaseCloudMusicApi', 'mpg123-decoder'],
              output: { format: 'es' }
            }
          }
        }
      },
      {
        entry: 'desktop/preload.ts',
        onstart(options) {
          options.reload()
        },
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              output: { format: 'es' }
            }
          }
        }
      },
      {
        entry: 'desktop/overlay-preload.ts',
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              output: { format: 'es' }
            }
          }
        }
      }
    ])
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
