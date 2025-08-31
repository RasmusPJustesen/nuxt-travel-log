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
    <div class="relative">
        <LocationForm
            v-if="locationStore.currentLocationStatus !== 'pending'"
            class="hidden md:block md:p-4"
            submit-icon="i-lucide-file-up"
            submit-label="Update"
            :on-submit
            :zoom="12"
            :initial-values="locationStore.currentLocation"
            @submit-complete="onSubmitComplete"
        />
        <USlideover
            side="left"
            class="block md:hidden absolute top-4 left-4 z-[99999999]"
            close-icon="i-lucide-arrow-right"
            title="Edit Location"
            description="Edit the details of this location."
        >
            <div>
                <UButton
                    class="flex items-center rounded-full"
                    icon="i-lucide-arrow-left"
                    label="Edit Location"
                />
            </div>

            <template #body>
                <LocationForm
                    submit-icon="i-lucide-file-up"
                    submit-label="Update"
                    :on-submit
                    :zoom="12"
                    :initial-values="locationStore.currentLocation"
                    @submit-complete="onSubmitComplete"
                />
            </template>
        </USlideover>
    </div>
</template>
