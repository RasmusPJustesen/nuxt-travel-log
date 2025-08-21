<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui"

const items = ref<NavigationMenuItem[][]>([
    [
        {
            label: "Travel Log",
            icon: "i-lucide-map-pin",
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
    <UContainer>
        <UNavigationMenu
            :items="items"
            variant="link"
            class="mb-2"
        >
            <template #colorMode>
                <AppColorModeButton />
            </template>
            <template #signIn>
                <UButton>Sign In</UButton>
            </template>
        </UNavigationMenu>
    </UContainer>
</template>
