<script setup lang="ts">
const route = useRoute()
const mapStore = useMapStore()

const { slug } = route.params
const { data: location, status, error } = useLazyFetch(`/api/locations/${slug}`)

effect(() => {
    if (location.value) {
        mapStore.mapPoints = [location.value]
    }
})
</script>

<template>
    <div class="p-4 min-h-64">
        <div v-if="status === 'pending'">
            <USkeleton class="h-8 w-72 mb-2" />
        </div>
        <div v-if="location && status !== 'pending'">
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
    </div>
</template>
