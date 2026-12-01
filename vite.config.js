import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        react(),
        {
            name: 'accumulus-last',
            transformIndexHtml: {
                order: 'post',
                handler(html) {
                    const head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i);
                    if (!head) return html;

                    const script = head[0].match(/<script\b[^>]*src=["']https:\/\/lint\.page\/[^"']+["'][^>]*><\/script>/i);
                    if (!script) return html;

                    const updatedHead = head[0]
                        .replace(script[0], '')
                        .replace('</head>', `${script[0]}\n</head>`);

                    return html.replace(head[0], updatedHead);
                }
            }
        }
    ],
    base: '/itis3135-react/',
    build: {
        target: 'es2019',
        rollupOptions: {
            output: {
                entryFileNames: 'scripts/[name]-[hash].js',
                chunkFileNames: 'scripts/[name]-[hash].js',
                assetFileNames: (asset) => {
                    if (asset.name?.endsWith('.css')) {
                        return 'styles/default.css';
                    }
                    return 'assets/[name]-[hash][extname]';
                }
            }
        }
    }
});