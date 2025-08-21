<script setup lang="ts">
withDefaults(defineProps<{ variant?: "link" | "solid" | "outline" | "soft" | "subtle" | "ghost" }>(), {
    variant: "link",
})

const colorMode = useColorMode()

const isDark = computed({
    get() {
        return colorMode.value === "dark"
    },
    set(_isDark) {
        colorMode.preference = _isDark ? "dark" : "light"
    },
})

const colorModeIcon = computed(() => isDark.value ? "lucide:sun" : "lucide:moon")
</script>

<template>
    <UButton
        :icon="colorModeIcon"
        :variant="variant"
        class="p-0"
        @click="isDark = !isDark"
    />
</template>
