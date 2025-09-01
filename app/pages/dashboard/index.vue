<script setup lang="ts">
import { createMapPointFromLocation } from "~~/server/utils/map-points"

const locationStore = useLocationStore()
const { locations, locationsStatus: status } = storeToRefs(locationStore)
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
    <div class="page-content-top">
        <h2 class="text-4xl font-bold">
            Locations
        </h2>
        <div v-if="status === 'pending'" class="location-list custom-scrollbar mb-[10px]">
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
        </div>
        <div v-else-if="locations && locations.length > 0" class="location-list custom-scrollbar">
            <UiLocationCard
                v-for="location in locations"
                :key="location.id"
                :map-point="createMapPointFromLocation(location)"
            />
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
