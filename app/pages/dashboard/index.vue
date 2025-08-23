<script setup lang="ts">
const { data: locations, status } = await useLazyFetch("/api/locations")

const sidebarStore = useSidebarStore()

watchEffect(() => {
    if (locations.value) {
        sidebarStore.loading = false
        sidebarStore.sidebarItems = locations.value.map(location => ({
            id: `location-${location.id}`,
            label: location.name,
            icon: "i-lucide-map-pin",
            to: `#`,
        }))
    }
    sidebarStore.loading = status.value === "pending"
})
</script>

<template>
    <div class="p-4">
        <h2 class="text-2xl font-bold">
            Locations
        </h2>
        <div v-if="status === 'pending'">
            <USkeleton class="h-8 w-full" />
        </div>
        <div v-else-if="locations && locations.length > 0" class="flex flex-wrap mt-4 gap-2">
            <UCard
                v-for="location in locations"
                :key="location.id"
                class="h-40 w-72"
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
