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

const title = "Add Location"
const description = "A location is place you have traveled or will travel to. It can be a city, country, state or point of interest. You can add specific times you visited this location after adding it."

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
                <h1 class="text-lg">
                    {{ title }}
                </h1>
                <p class="text-sm">
                    {{ description }}
                </p>
            </div>
            <LocationForm
                submit-icon="i-lucide-plus"
                submit-label="Add"
                :on-submit
                :zoom="10"
                @submit-complete="onSubmitComplete"
            />
        </div>
        <USlideover
            side="left"
            class="block md:hidden absolute top-4 left-4 z-[99999999]"
            close-icon="i-lucide-arrow-right"
            :title
            :description
        >
            <div>
                <UButton
                    class="flex items-center rounded-full"
                    icon="i-lucide-arrow-left"
                    :label="title"
                />
                <UButton
                    class="flex items-center rounded-full mt-2"
                    icon="i-lucide-search"
                    label="Search"
                    variant="outline"
                />
            </div>

            <template #body>
                <LocationForm
                    submit-icon="i-lucide-plus"
                    submit-label="Add"
                    :on-submit
                    :zoom="10"
                    @submit-complete="onSubmitComplete"
                />
            </template>
        </USlideover>
    </div>
</template>
