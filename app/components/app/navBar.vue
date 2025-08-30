<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui"

const authStore = useAuthStore()

const items = ref<NavigationMenuItem[][]>([
    [
        {
            label: "Travel Log",
            to: "/",
        },
    ],
    [
        {
            slot: "colorMode",
        },
        {
            slot: "signIn",
        },
    ],
])
</script>

<template>
    <UNavigationMenu
        :items="items"
        variant="link"
        color="neutral"
        class="mb-2"
    >
        <template v-if="!authStore.loading && !authStore.user" #colorMode>
            <ClientOnly>
                <AppColorModeButton />
            </ClientOnly>
        </template>
        <template #signIn>
            <AuthButton />
        </template>
    </UNavigationMenu>
</template>
