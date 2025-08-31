<script setup lang="ts">
import type { MapPoint } from "~~/shared/types"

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
            class="h-40 w-72 mb-2 shrink-0 cursor-pointer border-2 dark:bg-elevated/40 bg-muted"
            :class="{
                'border-primary': isPointSelected(mapPoint, mapStore.selectedPoint),
                'border-transparent': !isPointSelected(mapPoint, mapStore.selectedPoint),
            }"
            @mouseenter="mapStore.selectedPoint = mapPoint"
            @mouseleave="mapStore.selectedPoint = null"
        >
            <template #header>
                <h3 class="text-xl font-semibold">
                    {{ mapPoint.name }}
                </h3>
            </template>
            <p class="text-sm">
                {{ mapPoint.description }}
            </p>
        </UCard>
    </NuxtLink>
</template>
