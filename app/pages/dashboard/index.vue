<script setup lang="ts">
const locationStore = useLocationStore()
const { locations, status } = storeToRefs(locationStore)
const mapStore = useMapStore()

onMounted(() => {
    locationStore.refresh()
})
</script>

<template>
    <div class="p-4">
        <h2 class="text-2xl font-bold">
            Locations
        </h2>
        <div v-if="status === 'pending'" class="flex flex-nowrap mt-4 gap-2 overflow-auto p-1 custom-scrollbar mb-[10px]">
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
            <USkeleton class="h-40 w-72 mb-2 shrink-0" />
        </div>
        <div v-else-if="locations && locations.length > 0" class="flex flex-nowrap mt-4 gap-2 overflow-auto p-1 custom-scrollbar">
            <UCard
                v-for="location in locations"
                :key="location.id"
                class="h-40 w-72 mb-2 shrink-0 cursor-pointer border-2"
                :class="{
                    'border-primary': mapStore.selectedPoint?.id === location.id,
                    'border-transparent': mapStore.selectedPoint?.id !== location.id,
                }"
                @mouseenter="mapStore.selectedPoint = location"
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
