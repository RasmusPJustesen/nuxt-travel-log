<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui"
import type { FetchError } from "ofetch"

import formatDate from "#shared/formatDate"
import { createMapPointFromLocationLog } from "~~/server/utils/map-points"

const route = useRoute()
const locationStore = useLocationStore()
const { currentLocation: location, currentLocationStatus: status, currentLocationError: error } = storeToRefs(locationStore)
const toast = useToast()

const loading = computed(() => status.value === "pending")

const deleteLocationModal = ref(false)
const deleting = ref(false)

const dropdownItems = ref<DropdownMenuItem[]>([
    [{
        label: "Edit",
        icon: "i-lucide-folder-pen",
        onSelect: () => navigateTo(`/dashboard/location/${route.params.slug}/edit`),
    }],
    [{
        label: "Delete",
        icon: "i-lucide-trash",
        color: "error",
        onSelect: () => deleteLocationModal.value = true,
    }],
])

async function confirmDelete() {
    try {
        deleting.value = true
        await $fetch(`/api/locations/${route.params.slug}`, {
            method: "DELETE",
        })
        deleteLocationModal.value = false
        toast.add({
            title: "Location deleted",
            description: "The location has been successfully deleted.",
            color: "success",
        })
        navigateTo("/dashboard")
    }
    catch (e) {
        const error = e as FetchError
        toast.add({
            title: "Error",
            description: error.data?.statusMessage || error.statusMessage || "An error occurred while deleting the location.",
            color: "error",
        })
        console.error(error)
    }
    finally {
        deleting.value = false
    }
}

onMounted(() => {
    locationStore.refreshCurrentLocation()
})

onBeforeRouteUpdate((to) => {
    if (to.name === "dashboard-location-slug") {
        locationStore.refreshCurrentLocation()
    }
})

defineShortcuts({
    alt_e: () => navigateTo(`/dashboard/location/${route.params.slug}/edit`),
})
</script>

<template>
    <div class="md:page-content-top">
        <div v-if="loading" class="p-4">
            <USkeleton class="h-8 w-72 mb-2" />
        </div>
        <div v-if="error && !loading" class="p-4">
            <UAlert
                variant="subtle"
                color="error"
                title="Oh no!"
                :description="error?.statusMessage as string"
                icon="i-lucide-terminal"
                class="mt-4"
            />
        </div>
        <div v-if="route.name === 'dashboard-location-slug' && location && !loading" class="p-4">
            <div class="flex justify-between md:justify-start gap-4">
                <h1 class="text-xl md:text-4xl font-bold">
                    {{ location.name }}
                </h1>
                <UDropdownMenu
                    :items="dropdownItems"
                    :content="{
                        align: 'start',
                        side: 'bottom',
                        sideOffset: 8,
                    }"
                    :ui="{
                        content: 'w-48',
                    }"
                >
                    <UButton
                        icon="i-lucide-cog"
                        color="neutral"
                        variant="subtle"
                    />
                </UDropdownMenu>
            </div>
            <p>
                {{ location.description }}
            </p>
            <div v-if="!location.locationLogs.length" class="mt-4">
                <UButton
                    icon="i-lucide-plus"
                    label="Add a log to get started."
                    :to="`/dashboard/location/${location.slug}/add`"
                />
            </div>
        </div>
        <div v-if="route.name === 'dashboard-location-slug' && !loading && location?.locationLogs.length" class="location-list custom-scrollbar">
            <UiLocationCard
                v-for="log in location.locationLogs"
                :key="log.id"
                :map-point="createMapPointFromLocationLog(log)"
            >
                <template #dates>
                    <p class="text-xs italic text-muted">
                        <span v-if="log.startedAt !== log.endedAt">
                            {{ formatDate(log.startedAt) }} / {{ formatDate(log.endedAt) }}
                        </span>
                        <span v-else>
                            {{ formatDate(log.startedAt) }}
                        </span>
                    </p>
                </template>
            </UiLocationCard>
        </div>
        <div v-if="route.name !== 'dashboard-location-slug'">
            <NuxtPage />
        </div>
        <ConfirmationModal
            v-model:open="deleteLocationModal"
            :loading="deleting"
            title="Are you sure?"
            description="Deleting this location will also delete all of the associated logs. This action cannot be undone."
            confirmation-label="Yes, I am sure"
            cancel-label="Cancel"
            @close="deleteLocationModal = false"
            @update="confirmDelete"
        />
    </div>
</template>
