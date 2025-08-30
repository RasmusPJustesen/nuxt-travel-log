<script setup lang="ts">
import { createMapPointFromLocation, isPointSelected } from "~~/server/utils/map-points"

const locationStore = useLocationStore()
const { locations, locationsStatus: status } = storeToRefs(locationStore)
const mapStore = useMapStore()
const sidebarStore = useSidebarStore()

sidebarStore.sidebarItems?.forEach((item, idx) => {
    defineShortcuts({
        [`alt_${idx + 1}`]: () => {
            item.to && navigateTo(item.to)
        },
    })
})

onMounted(() => {
    locationStore.refreshLocations()
})
</script>

<template>
    <div class="p-4 min-h-64">
        <h2 class="text-2xl font-bold">
            Locations
        </h2>
        <div v-if="status === 'pending'" class="flex flex-nowrap mt-4 gap-2 overflow-auto p-1 custom-scrollbar mb-[10px]">
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
        </div>
        <div v-else-if="locations && locations.length > 0" class="flex flex-nowrap mt-4 gap-2 overflow-auto p-1 custom-scrollbar">
            <NuxtLink
                v-for="location in locations"
                :key="location.id"
                :to="{ name: 'dashboard-location-slug', params: { slug: location.slug } }"
            >
                <UCard
                    variant="subtle"
                    class="h-40 w-72 mb-2 shrink-0 cursor-pointer border-2 dark:bg-elevated/40 bg-muted"
                    :class="{
                        'border-primary': isPointSelected(location, mapStore.selectedPoint),
                        'border-transparent': !isPointSelected(location, mapStore.selectedPoint),
                    }"
                    @mouseenter="mapStore.selectedPoint = createMapPointFromLocation(location)"
                    @mouseleave="mapStore.selectedPoint = null"
                >
                    <template #header>
                        <h3 class="text-xl font-semibold">
                            {{ location.name }}
                        </h3>
                    </template>
                    <p class="text-sm">
                        {{ location.description }}
                    </p>
                </UCard>
            </NuxtLink>
        </div>
        <div v-else class="space-y-2 mt-4">
            <p>Add a location to get started</p>
            <UButton
                label="Add Location"
                to="/dashboard/add"
                icon="i-lucide-plus"
            />
        </div>
    </div>
</template>
