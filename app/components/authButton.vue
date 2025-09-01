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
        <div class="flex">
            <UAvatar
                v-if="authStore.user?.image"
                :src="authStore.user.image"
                :alt="firstName"
                class="block md:hidden"
            />
            <UButton
                class="hidden md:flex"
                :label="firstName"
                icon="i-lucide-user"
                variant="outline"
            />
        </div>
    </UDropdownMenu>
    <UButton
        v-else
        label="Sign In With Google"
        icon="i-lucide-log-in"
        :loading="authStore.loading"
        @click="authStore.signIn"
    />
</template>
