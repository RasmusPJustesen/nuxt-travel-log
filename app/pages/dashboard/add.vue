<script setup lang="ts">
import type { NominatimResult } from "~~/shared/types"
import type { FetchError } from "ofetch"
import type * as z from "zod"

import { InsertLocation } from "~~/server/lib/db/schema/location"
import { CENTER_EUROPE } from "~~/shared/constants"

const { $csrfFetch } = useNuxtApp()
const mapStore = useMapStore()

const schema = InsertLocation

type Schema = z.output<typeof schema>

const submitting = ref(false)
const submitted = ref(false)

const state = reactive<Partial<Schema>>({
    name: "",
    description: "",
    lat: (CENTER_EUROPE as [number, number])[1],
    long: (CENTER_EUROPE as [number, number])[0],
})

effect(() => {
    if (mapStore.addedPoint) {
        state.lat = mapStore.addedPoint.lat
        state.long = mapStore.addedPoint.long
    }
})

function formatNumber(num?: number) {
    if (!num)
        return "0.00000"
    return num.toFixed(5)
}

const initialState = JSON.stringify(state)

const toast = useToast()
async function onSubmit() {
    submitting.value = true
    try {
        await $csrfFetch("/api/locations", {
            method: "POST",
            body: state,
        })
        toast.add({ title: "Success", description: "The form has been submitted.", color: "success" })
        submitted.value = true
        navigateTo("/dashboard")
    }
    catch (e) {
        const error = e as FetchError
        toast.add({
            title: "Error",
            description: error.data?.statusMessage || error.statusMessage || "An error occurred while submitting the form.",
            color: "error",
        })
        console.error("Error inserting location:", error.data?.data)
    }
    finally {
        submitting.value = false
    }
}

function searchResultSelected(result: NominatimResult) {
    state.name = result.display_name
    mapStore.addedPoint = {
        id: 1,
        name: "Added Point",
        description: "",
        long: Number(result.lon),
        lat: Number(result.lat),
        centerMap: true,
    }
}

onMounted(() => {
    mapStore.addedPoint = {
        id: 1,
        name: "Added Point",
        description: "",
        long: (CENTER_EUROPE as [number, number])[0],
        lat: (CENTER_EUROPE as [number, number])[1],
    }
})

onBeforeRouteLeave(() => {
    if (!submitted.value && JSON.stringify(state) !== initialState) {
        // eslint-disable-next-line no-alert
        const confirm = window.confirm("You have unsaved changes. Are you sure you want to leave?")
        if (!confirm) {
            return false
        }
    }
    mapStore.addedPoint = null
    return true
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
        <UForm
            :schema="schema"
            :state="state"
            class="space-y-4 mt-4"
            :disabled="submitting"
            @submit="onSubmit"
        >
            <UFormField label="Name" name="name">
                <UInput v-model="state.name" class="w-full" />
            </UFormField>

            <UFormField label="Description" name="description">
                <UTextarea
                    v-model="state.description"
                    class="w-full"
                />
            </UFormField>

            <div>
                <p class="text-xs text-gray-400">
                    Current coordinates: {{ formatNumber(state.lat) }}, {{ formatNumber(state.long) }}
                </p>
                <p class="mt-2">
                    To set the coordinates:
                </p>
                <ul class="list-disc list-inside text-sm space-y-1 my-1">
                    <li>
                        Drag the <UIcon name="i-heroicons-map-pin-20-solid" class="text-warning" /> marker to your desired location.
                    </li>
                    <li>
                        Double click on the map.
                    </li>
                    <li>
                        Search for a location below.
                    </li>
                </ul>
            </div>

            <div class="flex justify-end gap-4">
                <UButton
                    type="button"
                    icon="i-lucide-arrow-left"
                    label="Cancel"
                    variant="outline"
                    :disabled="submitting"
                    @click="$router.back()"
                />
                <UButton
                    type="submit"
                    icon="i-lucide-plus"
                    label="Add"
                    :loading="submitting"
                />
            </div>
        </UForm>
        <USeparator class="my-6" />
        <AppPlaceSearch @result-selected="searchResultSelected" />
    </div>
</template>
