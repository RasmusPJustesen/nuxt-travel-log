import tailwindcss from "@tailwindcss/vite"

import "./server/lib/env"

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: "2025-07-15",
    devtools: { enabled: true },
    css: [
        "~/assets/css/main.css",
    ],
    modules: [
        "@nuxt/eslint",
        "@nuxt/ui",
        "@pinia/nuxt",
        "nuxt-csurf",
        "nuxt-maplibre",
    ],
    eslint: {
        config: {
            standalone: false,
        },
    },
    vite: {
        plugins: [
            tailwindcss(),
        ],
        optimizeDeps: {
            include: [
                "maplibre-gl",
            ],
        },
        server: {
            watch: {
                ignored: ["./docker-data/*"],
            },
        },
    },
    imports: {
        dirs: [
            "../shared/types",
            "../shared/utils",
            "../shared/constants",
            "../shared/zod-schemas",
        ],
    },
})
