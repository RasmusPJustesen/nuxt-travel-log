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
                    :text="point.label"
                    :content="{
                        align: 'center',
                        side: 'top',
                        sideOffset: 8,
                    }"
                >
                    <UIcon
                        name="i-heroicons-map-pin-20-solid"
                        size="28"
                        class="text-secondary"
                    />
                </UTooltip>
            </template>
            <MglPopup>
                <h3 class="text-lg">
                    {{ point.label }}
                </h3>
                <p v-if="point.description">
                    {{ point.description }}
                </p>
            </MglPopup>
        </MglMarker>
    </MglMap>
</template>
