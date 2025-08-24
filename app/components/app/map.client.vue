<script setup lang="ts">
import { CENTER_EUROPE } from "~/../shared/constants"

const colorMode = useColorMode()
const mapStore = useMapStore()

const style = computed(() => colorMode.value === "dark" ? "/styles/dark.json" : "https://tiles.openfreemap.org/styles/liberty")
const zoom = 3

onMounted(() => {
    mapStore.init()
})
</script>

<template>
    <MglMap
        :map-style="style"
        :center="CENTER_EUROPE"
        :zoom="zoom"
    >
        <MglNavigationControl />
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
