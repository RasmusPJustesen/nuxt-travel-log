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
                <ClientOnly>
                    <AppMap class="flex-1" />
                    <template #fallback>
                        <div class="flex-1 flex items-center justify-center gap-2 text-2xl">
                            <UIcon name="i-lucide-loader-circle" class="animate-spin" />
                            <div class="flex items-end">
                                <p class="mr-2">
                                    Loading map
                                </p>
                                <span class="dot animate-custom-bounce" style="animation-delay: 200ms;">.</span>
                                <span class="dot animate-custom-bounce" style="animation-delay: 350ms;">.</span>
                                <span class="dot animate-custom-bounce" style="animation-delay: 500ms;">.</span>
                            </div>
                        </div>
                    </template>
                </ClientOnly>
            </div>
        </div>
    </div>
</template>
