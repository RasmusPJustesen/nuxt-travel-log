<script setup lang="ts">
import type { InsertLocation } from "~~/server/lib/db/schema"

const locationStore = useLocationStore()
// const { $csrfFetch } = useNuxtApp()

// const toast = useToast()
async function onSubmit(values: InsertLocation) {
    console.log(values)
    // await $csrfFetch("/api/locations", {
    //     method: "POST",
    //     body: values,
    // })
    // toast.add({ title: "Success", description: "The location has been updated.", color: "success" })
    // navigateTo("/dashboard")
}
</script>

<template>
    <LocationForm
        :on-submit
        :initial-values="locationStore.currentLocation"
    />
</template>
