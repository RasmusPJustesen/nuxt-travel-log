<script setup lang="ts">
import type { MglEvent } from "@indoorequal/vue-maplibre-gl"
import type { MapPoint } from "~~/shared/types"
import type { LngLat } from "maplibre-gl"

import { isPointSelected } from "~~/server/utils/map-points"

import { CENTER_EUROPE } from "~/../shared/constants"

const colorMode = useColorMode()
const mapStore = useMapStore()

const style = computed(() => colorMode.value === "dark" ? "/styles/dark.json" : "https://tiles.openfreemap.org/styles/liberty")
const zoom = 3

function updateAddedPoint(location: LngLat) {
    if (mapStore.addedPoint) {
        mapStore.addedPoint.long = location.lng
        mapStore.addedPoint.lat = location.lat
    }
}

function onDoubleClick(mglEvent: MglEvent<"dblclick">) {
    if (mapStore.addedPoint) {
        mapStore.addedPoint.lat = mglEvent.event.lngLat.lat
        mapStore.addedPoint.long = mglEvent.event.lngLat.lng
    }
}

function goToPoint(point: MapPoint) {
    if (!point.to)
        return
    navigateTo(point.to)
}

onMounted(() => {
    mapStore.init()
})
</script>

<template>
    <MglMap
        :map-style="style"
        :center="CENTER_EUROPE"
        :zoom="zoom"
        @map:dblclick="onDoubleClick"
    >
        <MglNavigationControl />
        <MglMarker
            v-if="mapStore.addedPoint"
            draggable
            :coordinates="[mapStore.addedPoint.long, mapStore.addedPoint.lat]"
            class-name="z-50"
            @update:coordinates="updateAddedPoint"
        >
            <template #marker>
                <UTooltip
                    default-open
                    :delay-duration="0"
                    text="Drag to your desired location"
                    class="hover:cursor-pointer"
                    :content="{
                        align: 'center',
                        side: 'top',
                        sideOffset: 8,
                    }"
                >
                    <UIcon
                        name="i-heroicons-map-pin-20-solid"
                        size="35"
                        class="text-warning"
                    />
                </UTooltip>
            </template>
        </MglMarker>
        <MglMarker
            v-for="point in mapStore.mapPoints"
            :key="point.id"
            :coordinates="[point.long, point.lat]"
        >
            <template #marker>
                <UTooltip
                    :open="isPointSelected(point, mapStore.selectedPoint)"
                    :delay-duration="0"
                    :text="point.name"
                    class="hover:cursor-pointer"
                    :content="{
                        align: 'center',
                        side: 'top',
                        sideOffset: 8,
                    }"
                >
                    <UIcon
                        name="i-heroicons-map-pin-20-solid"
                        :size="isPointSelected(point, mapStore.selectedPoint) ? 32 : 28"
                        :class="isPointSelected(point, mapStore.selectedPoint) ? 'text-primary' : 'text-secondary'"
                        @mouseenter="mapStore.selectedPoint = point"
                        @mouseleave="mapStore.selectedPoint = null"
                        @click.ctrl="goToPoint(point)"
                    />
                </UTooltip>
            </template>
            <MglPopup>
                <h3 class="text-lg">
                    {{ point.name }}
                </h3>
                <p v-if="point.description">
                    {{ point.description }}
                </p>
                <div v-if="point.to" class="flex justify-center items-end mt-4">
                    <UButton :to="point.to" :label="point.toLabel || 'View'" />
                </div>
            </MglPopup>
        </MglMarker>
    </MglMap>
</template>
