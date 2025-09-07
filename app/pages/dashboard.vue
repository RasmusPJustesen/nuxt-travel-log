<script setup lang="ts">
import { CURRENT_LOCATION_LOG_PAGES, CURRENT_LOCATION_PAGES, EDIT_PAGES, LOCATION_PAGES } from "#shared/constants"

definePageMeta({
    layout: "authenticated",
})
const route = useRoute()
const router = useRouter()

const sidebarStore = useSidebarStore()
const locationStore = useLocationStore()

const { currentLocation, currentLocationStatus } = storeToRefs(locationStore)

effect(() => {
    if (LOCATION_PAGES.has(route.name?.toString() ?? "")) {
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
    }
    else if (CURRENT_LOCATION_PAGES.has(route.name?.toString() ?? "")) {
        sidebarStore.sidebarTopItems = [
            {
                id: "link-dashboard",
                slug: "dashboard",
                label: "Back to locations",
                icon: "i-lucide-arrow-left",
                to: "/dashboard",
            },
        ]

        if (currentLocation.value && currentLocationStatus.value !== "pending") {
            sidebarStore.sidebarTopItems.push({
                id: "link-dashboard",
                slug: currentLocation.value.slug,
                label: currentLocation.value.name,
                icon: "i-lucide-map",
                to: { name: "dashboard-location-slug", params: { slug: route.params.slug } },
            }, {
                id: "link-dashboard-edit",
                slug: "dashboard-location-slug-edit",
                label: "Edit Location",
                icon: "i-lucide-folder-pen",
                to: { name: "dashboard-location-slug-edit", params: { slug: route.params.slug } },
            }, {
                id: "link-dashboard-add",
                slug: "dashboard-location-slug-add",
                label: "Add Log",
                icon: "i-lucide-plus",
                to: { name: "dashboard-location-slug-add", params: { slug: route.params.slug } },
            })
        }
    }
    else if (CURRENT_LOCATION_LOG_PAGES.has(route.name?.toString() ?? "")) {
        if (currentLocation.value && currentLocationStatus.value !== "pending") {
            sidebarStore.sidebarTopItems = [
                {
                    id: "link-location",
                    label: `Back to ${currentLocation.value.name}`,
                    icon: "i-lucide-arrow-left",
                    to: { name: "dashboard-location-slug", params: { slug: route.params.slug } },
                },
                {
                    id: "link-view-location-log",
                    label: "View Log",
                    icon: "i-lucide-eye",
                    to: { name: "dashboard-location-slug-id", params: { slug: route.params.slug, id: route.params.id } },
                },
                {
                    id: "link-edit-location-log",
                    label: "Edit Log",
                    icon: "i-lucide-folder-pen",
                    to: { name: "dashboard-location-slug-id-edit", params: { slug: route.params.slug, id: route.params.id } },
                },
            ]
        }
    }
})

if (LOCATION_PAGES.has(route.name?.toString() ?? "")) {
    await locationStore.refreshLocations()
}

if (CURRENT_LOCATION_PAGES.has(route.name?.toString() ?? "") || CURRENT_LOCATION_LOG_PAGES.has(route.name?.toString() ?? "")) {
    await locationStore.refreshCurrentLocation()
}

if (CURRENT_LOCATION_LOG_PAGES.has(route.name?.toString() ?? "")) {
    await locationStore.refreshCurrentLocationLog()
}

defineShortcuts({
    alt_a: () => navigateTo("/dashboard/add"),
    alt_q: () => navigateTo("/dashboard"),
    alt_e: () => void (0),
    alt_z: () => router.back(),
    alt_x: () => router.forward(),
})

onMounted(() => {
    if (route.path !== "/dashboard") {
        locationStore.refreshLocations()
    }
})
</script>

<template>
    <div class="flex-1 flex">
        <AppSideBar class="hidden md:block z-100" />
        <div class="flex-1 overflow-auto">
            <div
                class="flex size-full"
                :class="{
                    'flex-col': !EDIT_PAGES.has(route.name?.toString() ?? ''),
                }"
            >
                <NuxtPage
                    :class="{
                        'md:w-96 md:shrink-0': EDIT_PAGES.has(route.name?.toString() ?? ''),
                    }"
                />
                <ClientOnly>
                    <div class="flex-1 p-2 md:pl-0">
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
