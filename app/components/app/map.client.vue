<script setup lang="ts">
import type { MglEvent } from "@indoorequal/vue-maplibre-gl"
import type { LngLat } from "maplibre-gl"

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
                        :size="mapStore.selectedPoint === point ? 32 : 28"
                        :class="mapStore.selectedPoint === point ? 'text-primary' : 'text-secondary'"
                        @mouseenter="mapStore.selectedPoint = point"
                        @mouseleave="mapStore.selectedPoint = null"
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
            </MglPopup>
        </MglMarker>
    </MglMap>
</template>
