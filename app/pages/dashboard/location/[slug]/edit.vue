<script setup lang="ts">
import type { InsertLocation } from "~~/server/lib/db/schema"

const locationStore = useLocationStore()
const { $csrfFetch } = useNuxtApp()
const route = useRoute()

const toast = useToast()
async function onSubmit(values: InsertLocation) {
    await $csrfFetch(`/api/locations/${route.params.slug}`, {
        method: "put",
        body: values,
    })
    toast.add({ title: "Success", description: "The location has been updated.", color: "success" })
}

function onSubmitComplete() {
    navigateTo({
        name: "dashboard-location-slug",
        params: {
            slug: route.params.slug,
        },
    })
}
</script>

<template>
    <LocationForm
        v-if="locationStore.currentLocationStatus !== 'pending'"
        submit-icon="i-lucide-file-up"
        submit-label="Update"
        :on-submit
        :initial-values="locationStore.currentLocation"
        @submit-complete="onSubmitComplete"
    />
</template>
