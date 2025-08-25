<script setup lang="ts">
const route = useRoute()
const locationStore = useLocationStore()
const { currentLocation: location, currentLocationStatus: status, currentLocationError: error } = storeToRefs(locationStore)

onMounted(() => {
    locationStore.refreshCurrentLocation()
})

onBeforeRouteUpdate((to) => {
    if (to.name === "dashboard-location-slug") {
        locationStore.refreshCurrentLocation()
    }
})

defineShortcuts({
    alt_e: () => navigateTo(`/dashboard/location/${route.params.slug}/edit`),
})
</script>

<template>
    <div class="p-4 min-h-64">
        <div v-if="status === 'pending'">
            <USkeleton class="h-8 w-72 mb-2" />
        </div>
        <div v-if="error && status !== 'pending'">
            <UAlert
                variant="subtle"
                color="error"
                title="Oh no!"
                :description="error?.statusMessage as string"
                icon="i-lucide-terminal"
                class="mt-4"
            />
        </div>
        <div v-if="route.name === 'dashboard-location-slug' && location && status !== 'pending'">
            <h2 class="text-xl">
                {{ location.name }}
            </h2>
            <p class="text-sm">
                {{ location.description }}
            </p>
            <div v-if="!location.locationLogs.length" class="mt-4">
                <UButton
                    icon="i-lucide-plus"
                    label="Add a log to get started."
                />
            </div>
        </div>
        <div v-if="route.name !== 'dashboard-location-slug'">
            <NuxtPage />
        </div>
    </div>
</template>
