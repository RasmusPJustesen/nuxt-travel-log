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
        <AppSideBar class="z-100" />
        <div class="flex-1 overflow-auto">
            <div class="flex size-full" :class="{ 'flex-col': route.path !== '/dashboard/add' }">
                <NuxtPage />
                <AppMap class="flex-1" />
            </div>
        </div>
    </div>
</template>
