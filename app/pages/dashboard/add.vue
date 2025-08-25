<script setup lang="ts">
import type { InsertLocation } from "~~/server/lib/db/schema"

const { $csrfFetch } = useNuxtApp()

const toast = useToast()
async function onSubmit(values: InsertLocation) {
    await $csrfFetch("/api/locations", {
        method: "POST",
        body: values,
    })
}

function onSubmitComplete() {
    toast.add({ title: "Success", description: `Location successfully added`, color: "success" })
    navigateTo("/dashboard")
}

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
    <div class="max-w-md mx-auto p-4">
        <div>
            <h1 class="text-lg">
                Add Location
            </h1>
            <p class="text-sm">
                A location is place you have traveled or will travel to. It can be a city, country, state or point of interest. You can add specific times you visited this location after adding it.
            </p>
        </div>
        <LocationForm
            submit-icon="i-lucide-plus"
            submit-label="Add"
            :on-submit
            @submit-complete="onSubmitComplete"
        />
    </div>
</template>
