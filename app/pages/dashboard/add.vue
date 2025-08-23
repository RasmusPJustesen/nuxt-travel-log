<script setup lang="ts">
import type { FetchError } from "ofetch"
import type * as z from "zod"

import { InsertLocation } from "~~/server/lib/db/schema/location"

const { $csrfFetch } = useNuxtApp()

const schema = InsertLocation

type Schema = z.output<typeof schema>

const submitting = ref(false)
const submitted = ref(false)

const state = reactive<Partial<Schema>>({
    name: "",
    description: "",
    lat: 0,
    long: 0,
})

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

onBeforeRouteLeave(() => {
    if (!submitted.value && JSON.stringify(state) !== initialState) {
        // eslint-disable-next-line no-alert
        return window.confirm("You have unsaved changes. Are you sure you want to leave?")
    }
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
                    class="w-full p-1"
                />
            </UFormField>

            <UFormField label="Latitude" name="lat">
                <UInput
                    v-model.number="state.lat"
                    type="number"
                    step="any"
                    :min="-90"
                    :max="90"
                    class="w-full"
                    placeholder="e.g. 11.7331006"
                />
            </UFormField>

            <UFormField label="Longitude" name="long">
                <UInput
                    v-model.number="state.long"
                    type="number"
                    step="any"
                    :min="-180"
                    :max="180"
                    class="w-full"
                    placeholder="e.g. 122.1234567"
                />
            </UFormField>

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
    </div>
</template>
