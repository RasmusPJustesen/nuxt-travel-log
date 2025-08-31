<script setup lang="ts">
withDefaults(defineProps<{ variant?: "link" | "solid" | "outline" | "soft" | "subtle" | "ghost" }>(), {
    variant: "link",
})

const { isDark, colorModeIcon } = useCustomColorMode()
</script>

<template>
    <UButton
        :icon="colorModeIcon"
        :variant="variant"
        class="p-0"
        @click="isDark = !isDark"
    />
</template>
