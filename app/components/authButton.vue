<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui"

const authStore = useAuthStore()
const { isDark, colorModeIcon, colorModeLabel } = useCustomColorMode()

const items = computed<DropdownMenuItem[]>(() => [
    [
        {
            label: colorModeLabel.value,
            icon: colorModeIcon.value,
            onSelect: () => isDark.value = !isDark.value,
        },
    ],
    [{
        label: "Sign Out",
        icon: "i-lucide-log-out",
        onSelect: () => navigateTo("/sign-out"),
    }],
])

const firstName = computed(() => authStore.user?.name.split(" ")[0])
</script>

<template>
    <UDropdownMenu
        v-if="!authStore.loading && authStore.user"
        :items="items"
        :content="{
            align: 'end',
            side: 'bottom',
            sideOffset: 8,
        }"
        :ui="{
            content: 'w-48',
        }"
    >
        <UButton
            class="hidden md:flex"
            :label="firstName"
            :avatar="authStore.user.image ? {
                src: authStore.user.image,
            } : undefined"
            variant="outline"
        />
        <UButton
            class="md:hidden"
            :avatar="authStore.user.image ? {
                src: authStore.user.image,
            } : undefined"
            variant="outline"
        />
    </UDropdownMenu>
    <UButton
        v-else
        label="Sign In With Google"
        icon="i-lucide-log-in"
        :loading="authStore.loading"
        @click="authStore.signIn"
    />
</template>
