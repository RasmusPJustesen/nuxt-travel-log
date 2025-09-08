<script setup lang="ts">
import type { InsertLocationLog } from "~~/server/lib/db/schema"

const locationStore = useLocationStore()
const { $csrfFetch } = useNuxtApp()
const route = useRoute()

const toast = useToast()
async function onSubmit(values: InsertLocationLog) {
    await $csrfFetch(`/api/locations/${route.params.slug}/${route.params.id}`, {
        method: "put",
        body: values,
    })
    toast.add({ title: "Success", description: "The log has been updated.", color: "success" })
}

function onSubmitComplete() {
    navigateTo({
        name: "dashboard-location-slug-id",
        params: {
            slug: route.params.slug,
            id: route.params.id,
        },
    })
}
</script>

<template>
    <div class="relative">
        <LocationLogForm
            v-if="locationStore.currentLocationLogStatus !== 'pending'"
            class="hidden md:block md:p-4"
            submit-icon="i-lucide-file-up"
            submit-label="Update"
            :on-submit
            :zoom="12"
            :initial-values="locationStore.currentLocationLog"
            @submit-complete="onSubmitComplete"
        />
        <USlideover
            side="left"
            class="block md:hidden absolute top-4 left-4 z-[99999999]"
            close-icon="i-lucide-arrow-right"
            title="Edit Log"
            description="Edit the details of this log."
        >
            <div>
                <UButton
                    class="flex items-center rounded-full"
                    icon="i-lucide-arrow-left"
                    label="Edit Log"
                />
            </div>

            <template #body>
                <LocationLogForm
                    submit-icon="i-lucide-file-up"
                    submit-label="Update"
                    :on-submit
                    :zoom="12"
                    :initial-values="locationStore.currentLocationLog"
                    @submit-complete="onSubmitComplete"
                />
            </template>
        </USlideover>
    </div>
</template>
