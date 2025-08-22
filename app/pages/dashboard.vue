<script setup lang="ts">
definePageMeta({
    layout: "authenticated",
})
</script>

<template>
    <div class="flex-1 flex">
        <AppSideBar />
        <div class="flex-1">
            <NuxtPage />
        </div>
    </div>
</template>
