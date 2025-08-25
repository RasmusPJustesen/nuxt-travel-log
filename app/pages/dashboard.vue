<script setup lang="ts">
definePageMeta({
    layout: "authenticated",
})
const route = useRoute()

const sidebarStore = useSidebarStore()
const locationStore = useLocationStore()

effect(() => {
    switch (route.name) {
        case "dashboard":
            sidebarStore.sidebarTopItems = [
                {
                    id: "link-dashboard",
                    slug: "dashboard",
                    label: "Locations",
                    icon: "i-lucide-map",
                    to: "/dashboard",
                },
                {
                    id: "link-dashboard-add",
                    slug: "dashboard-add",
                    label: "Add locations",
                    icon: "i-lucide-plus",
                    to: "/dashboard/add",
                },
            ]
            break
        case "dashboard-location-slug":
            sidebarStore.sidebarTopItems = [
                {
                    id: "link-dashboard",
                    slug: "dashboard",
                    label: "Back to locations",
                    icon: "i-lucide-arrow-left",
                    to: "/dashboard",
                },
                {
                    id: "link-dashboard",
                    slug: locationStore.currentLocation?.slug,
                    label: locationStore.currentLocation?.name,
                    icon: "i-lucide-map",
                    to: `/dashboard/location/${locationStore.currentLocation?.slug}`,
                },
                {
                    id: "link-dashboard-edit",
                    slug: "dashboard-location-slug-edit",
                    label: "Edit",
                    icon: "i-lucide-folder-pen",
                    to: `/dashboard/location/${locationStore.currentLocation?.slug}/edit`,
                },
                {
                    id: "link-dashboard-add",
                    slug: "dashboard-location-slug-add",
                    label: "Add Log",
                    icon: "i-lucide-plus",
                    to: `/dashboard/location/${locationStore.currentLocation?.slug}/add`,
                },
            ]
            break
    }
})

onMounted(() => {
    if (route.path !== "/dashboard") {
        locationStore.refreshLocations()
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
                    <div class="flex-1">
                        <AppMap />
                    </div>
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
