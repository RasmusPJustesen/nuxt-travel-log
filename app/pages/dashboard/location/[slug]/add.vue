<script setup lang="ts">
import type { InsertLocationLog } from "~~/server/lib/db/schema"

import { CENTER_EUROPE } from "#shared/constants"

const { $csrfFetch } = useNuxtApp()
const route = useRoute()

const toast = useToast()
const { currentLocation } = useLocationStore()

async function onSubmit(values: InsertLocationLog) {
    await $csrfFetch(`/api/locations/${route.params.slug}/add`, {
        method: "POST",
        body: values,
    })
}

function onSubmitComplete() {
    toast.add({ title: "Success", description: `Location successfully added`, color: "success" })
    navigateTo("/dashboard")
}

const title = "Add Log"
const description = "A log is a specific entry in the location log."

const sidebarStore = useSidebarStore()

sidebarStore.sidebarItems?.forEach((item, idx) => {
    defineShortcuts({
        [`alt_${idx + 1}`]: () => {
            item.to && navigateTo(item.to)
        },
    })
})
</script>

<template>
    <div class="relative">
        <div class="hidden md:block max-w-md mx-auto p-4">
            <div>
                <h1 class="text-4xl font-bold">
                    {{ title }}
                </h1>
                <p class="text-sm">
                    {{ description }}
                </p>
            </div>
            <LocationLogForm
                class="md:p-4"
                submit-label="Add Log"
                submit-icon="i-lucide-plus"
                :zoom="12"
                :on-submit
                :initial-values="{
                    name: '',
                    description: '',
                    long: currentLocation?.long || (CENTER_EUROPE as [number, number])[0],
                    lat: currentLocation?.lat || (CENTER_EUROPE as [number, number])[1],
                    startedAt: null as any,
                    endedAt: null as any,
                }"
                @submit-complete="onSubmitComplete"
            />
        </div>
    </div>
</template>
