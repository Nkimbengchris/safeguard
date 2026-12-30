import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'
import manifest from './manifest.json' with { type: 'json' }

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        crx({ manifest }),
    ],
    build: {
        rolldownOptions: {
            input: {
                offscreen: 'src/offscreen/offscreen.html',
                blocked: 'src/blocked.html',
                options: 'src/options.html'
            }
        }
    }
})
