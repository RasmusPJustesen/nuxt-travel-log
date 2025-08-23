<script setup lang="ts">
definePageMeta({
    layout: "authenticated",
})
const route = useRoute()

const locationStore = useLocationStore()

onMounted(() => {
    if (route.path !== "/dashboard") {
        locationStore.refresh()
    }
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
