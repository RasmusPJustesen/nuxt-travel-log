<script setup lang="ts">
import type { MapPoint } from "#shared/types"

import { isPointSelected } from "~~/server/utils/map-points"

defineProps<{
    mapPoint: MapPoint
}>()

const mapStore = useMapStore()
</script>

<template>
    <NuxtLink
        :to="mapPoint.to"
    >
        <UCard
            variant="subtle"
            class="h-40 w-72 mb-2 shrink-0 cursor-pointer border-2 bg-highlighted"
            :class="{
                'border-primary': isPointSelected(mapPoint, mapStore.selectedPoint),
                'border-transparent': !isPointSelected(mapPoint, mapStore.selectedPoint),
            }"
            @mouseenter="mapStore.selectedPoint = mapPoint"
            @mouseleave="mapStore.selectedPoint = null"
        >
            <template #header>
                <slot name="dates" />
                <h3 class="text-2xl font-semibold truncate">
                    {{ mapPoint.name }}
                </h3>
            </template>
            <p>
                {{ mapPoint.description }}
            </p>
        </UCard>
    </NuxtLink>
</template>
