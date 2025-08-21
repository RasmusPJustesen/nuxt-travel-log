<script setup lang="ts">
const authStore = useAuthStore()
</script>

<template>
    <UButton
        label="Sign In With Google"
        icon="i-lucide-log-in"
        :loading="authStore.loading"
        @click="authStore.signIn"
    />
</template>
