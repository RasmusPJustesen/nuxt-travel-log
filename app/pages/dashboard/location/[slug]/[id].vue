<script setup lang="ts">
import type { DropdownMenuItem } from "@nuxt/ui"
import type { FetchError } from "ofetch"

import formatDate from "#shared/formatDate"

const route = useRoute()
const locationStore = useLocationStore()
const { currentLocationLog: locationLog, currentLocationLogStatus: status, currentLocationLogError: error } = storeToRefs(locationStore)
const toast = useToast()

const loading = computed(() => status.value === "pending")

const deleteLocationLogModal = ref(false)
const deleting = ref(false)

const dropdownItems = ref<DropdownMenuItem[]>([
    [{
        label: "Edit",
        icon: "i-lucide-folder-pen",
        onSelect: () => navigateTo(`/dashboard/location/${route.params.slug}/${route.params.id}/edit`),
    }],
    [{
        label: "Delete",
        icon: "i-lucide-trash",
        color: "error",
        onSelect: () => deleteLocationLogModal.value = true,
    }],
])

async function confirmDelete() {
    try {
        deleting.value = true
        await $fetch(`/api/locations/${route.params.slug}/${route.params.id}`, {
            method: "DELETE",
        })
        deleteLocationLogModal.value = false
        toast.add({
            title: "Log deleted",
            description: "The log has been successfully deleted.",
            color: "success",
        })
        navigateTo({
            name: "dashboard-location-slug",
            params: { slug: route.params.slug },
        })
    }
    catch (e) {
        const error = e as FetchError
        toast.add({
            title: "Error",
            description: error.data?.statusMessage || error.statusMessage || "An error occurred while deleting the log.",
            color: "error",
        })
        console.error(error)
    }
    finally {
        deleting.value = false
    }
}

onMounted(() => {
    locationStore.refreshCurrentLocationLog()
})

onBeforeRouteUpdate((to) => {
    if (to.name === "dashboard-location-slug-id") {
        locationStore.refreshCurrentLocationLog()
    }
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
        <div v-if="route.name === 'dashboard-location-slug-id' && locationLog && !loading" class="p-4">
            <p class="text-xs italic text-muted">
                <span v-if="locationLog.startedAt !== locationLog.endedAt">
                    {{ formatDate(locationLog.startedAt) }} / {{ formatDate(locationLog.endedAt) }}
                </span>
                <span v-else>
                    {{ formatDate(locationLog.startedAt) }}
                </span>
            </p>
            <div class="flex justify-between md:justify-start gap-4">
                <h1 class="text-xl md:text-4xl font-bold">
                    {{ locationLog.name }}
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
                {{ locationLog.description }}
            </p>
        </div>
        <div v-else>
            <NuxtPage />
        </div>
        <ConfirmationModal
            v-model:open="deleteLocationLogModal"
            :loading="deleting"
            title="Are you sure?"
            :description="`You are about to delete the log '${locationLog?.name}'.`"
            confirmation-label="Yes, I am sure"
            cancel-label="Cancel"
            @close="deleteLocationLogModal = false"
            @update="confirmDelete"
        />
    </div>
</template>
