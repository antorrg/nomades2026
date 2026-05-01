import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
    test: {
        // Ejecuta este archivo ANTES que cualquier test suite
        // Se encarga de cargar el .env correcto según APP_ENV
        setupFiles: ['./vitest.setup.ts'],
        globals: true,
    },
    resolve: {
        alias: {
            // Resuelve el alias @/ que usa Next.js para que Vitest también lo entienda
            '@': path.resolve(__dirname, './'),
        },
    },
})
