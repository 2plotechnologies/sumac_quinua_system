import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function loadPlugin(pkgSubpath, fallbackRelativePath) {
    const frontendPath = path.resolve(__dirname, 'resources/js/node_modules', fallbackRelativePath);
    if (fs.existsSync(frontendPath)) {
        return await import(pathToFileURL(frontendPath).href);
    }
    return await import(pkgSubpath);
}

const { default: react } = await loadPlugin(
    '@vitejs/plugin-react',
    '@vitejs/plugin-react/dist/index.js',
);
const { tanstackRouter } = await loadPlugin(
    '@tanstack/router-plugin/vite',
    '@tanstack/router-plugin/dist/esm/vite.js',
);
const { default: tailwindcss } = await loadPlugin(
    '@tailwindcss/vite',
    '@tailwindcss/vite/dist/index.mjs',
);

export default defineConfig({
    plugins: [
        tanstackRouter({
            target: 'react',
            autoCodeSplitting: true,
            routesDirectory: path.resolve(__dirname, 'resources/js/src/routes'),
            generatedRouteTree: path.resolve(__dirname, 'resources/js/src/routeTree.gen.ts'),
        }),
        laravel({
            input: ['resources/js/src/main.tsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js/src'),
        },
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
