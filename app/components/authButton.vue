<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui"

const authStore = useAuthStore()

const items = ref<DropdownMenuItem[]>([
    {
        label: "Sign Out",
        icon: "i-lucide-log-out",
        onSelect: () => navigateTo("/sign-out"),
    },
])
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
            :label="authStore.user.name"
            :avatar="authStore.user.image ? {
                src: authStore.user.image,
            } : undefined"
            color="neutral"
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
