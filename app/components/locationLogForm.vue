<script setup lang="ts">
import type { NominatimResult } from "~~/shared/types"
import type { FetchError } from "ofetch"
import type * as z from "zod"

import { CalendarDate } from "@internationalized/date"
import { InsertLocationLog } from "~~/server/lib/db/schema"
import { CENTER_EUROPE } from "~~/shared/constants"

const props = defineProps<{
    initialValues?: InsertLocationLog | null
    submitLabel: string
    submitIcon: string
    zoom?: number
    onSubmit: (location: InsertLocationLog) => Promise<any>
}>()

const emit = defineEmits<{
    submitComplete: []
}>()

const descriptionField = useTemplateRef("descriptionField")

const mapStore = useMapStore()

const submitting = ref(false)
const submitted = ref(false)

const toast = useToast()

const schema = InsertLocationLog

type Schema = z.output<typeof schema>

function formatNumber(num?: number) {
    if (!num)
        return "0.00000"
    return num.toFixed(5)
}

const state = reactive<Schema>({
    name: props.initialValues?.name || "",
    description: props.initialValues?.description || "",
    lat: props.initialValues?.lat || (CENTER_EUROPE as [number, number])[1],
    long: props.initialValues?.long || (CENTER_EUROPE as [number, number])[0],
    startedAt: props.initialValues?.startedAt || Date.now() - (24 * 60 * 60 * 1000),
    endedAt: props.initialValues?.endedAt || Date.now(),
})

const rangePickerStartedAt = computed({
    get() {
        // Convert the timestamp (number) to a CalendarDate
        const date = new Date(state.startedAt)
        return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate())
    },
    set(value: CalendarDate) {
        // Convert CalendarDate back to a timestamp (number)
        const date = new Date(value.year, value.month - 1, value.day)
        state.startedAt = date.getTime()
    },
})

const rangePickerEndedAt = computed({
    get() {
        // Convert the timestamp (number) to a CalendarDate
        const date = new Date(state.endedAt)
        return new CalendarDate(date.getFullYear(), date.getMonth() + 1, date.getDate())
    },
    set(value: CalendarDate) {
        // Convert CalendarDate back to a timestamp (number)
        const date = new Date(value.year, value.month - 1, value.day)
        state.endedAt = date.getTime()
    },
})

effect(() => {
    if (mapStore.addedPoint) {
        state.lat = mapStore.addedPoint.lat
        state.long = mapStore.addedPoint.long
    }
})

const initialState = JSON.stringify(state)

const formIsDirty = computed(() => JSON.stringify(state) !== initialState)

function searchResultSelected(result: NominatimResult) {
    if (!state.name) {
        state.name = result.display_name
    }
    mapStore.addedPoint = {
        id: 1,
        name: "Added Point",
        description: "",
        long: Number(result.lon),
        lat: Number(result.lat),
        centerMap: true,
    }
}

async function onSubmit() {
    try {
        submitting.value = true
        await props.onSubmit(state as InsertLocationLog)
        submitted.value = true
        emit("submitComplete")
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
    if (!submitted.value && formIsDirty.value) {
        // eslint-disable-next-line no-alert
        const confirm = window.confirm("You have unsaved changes. Are you sure you want to leave?")
        if (!confirm) {
            return false
        }
    }
    mapStore.addedPoint = null
    return true
})

onMounted(() => {
    mapStore.addedPoint = {
        id: 1,
        name: "Added Point",
        description: "",
        long: props.initialValues?.long || (CENTER_EUROPE as [number, number])[0],
        lat: props.initialValues?.lat || (CENTER_EUROPE as [number, number])[1],
        zoom: props.zoom || 6,
    }
})

defineShortcuts({
    alt_enter: () => descriptionField.value?.textareaRef?.focus(),
})
</script>

<template>
    <div class="flex flex-col">
        <UForm
            :schema="schema"
            :state="state"
            class="space-y-4 md:mt-4 order-3 md:order-1"
            :disabled="submitting"
            @submit="onSubmit"
        >
            <UFormField label="Name" name="name">
                <UInput v-model="state.name" class="w-full" />
            </UFormField>

            <UFormField label="Description" name="description">
                <UTextarea
                    ref="descriptionField"
                    v-model="state.description"
                    class="w-full"
                />
            </UFormField>

            <UFormField label="Start  date" name="startDate">
                <UiRangePicker v-model:start="rangePickerStartedAt" v-model:end="rangePickerEndedAt" />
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
                    <li class="hidden md:list-item">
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
                    :icon="props.submitIcon"
                    :label="props.submitLabel"
                    :disabled="!formIsDirty"
                    :loading="submitting"
                />
            </div>
        </UForm>
        <USeparator class="my-6 order-2" />
        <AppPlaceSearch class="order-1 md:order-3" @result-selected="searchResultSelected" />
    </div>
</template>
