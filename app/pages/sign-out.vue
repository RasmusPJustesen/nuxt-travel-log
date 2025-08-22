<script setup lang="ts">
const authStore = useAuthStore()

onMounted(() => authStore.signOut())
</script>

<template>
    <USkeleton class="h-8 w-full" />
</template>
