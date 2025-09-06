import type { MapPoint } from "#shared/types"

import { CENTER_EUROPE } from "~~/shared/constants"

export const useMapStore = defineStore("map", () => {
    const mapPoints = ref<MapPoint[]>([])
    const selectedPoint = ref<MapPoint | null>(null)
    const addedPoint = ref<MapPoint & { centerMap?: boolean, zoom?: number } | null>(null)

    async function init() {
        const { useMap } = await import("@indoorequal/vue-maplibre-gl")
        const { LngLatBounds } = await import("maplibre-gl")

        const map = useMap()

        effect(() => {
            const firstPoint = mapPoints.value[0]
            if (!firstPoint) {
                map.map?.flyTo({
                    center: CENTER_EUROPE,
                    zoom: 2,
                })
                return
            }
            const bounds = mapPoints.value.reduce((bounds, point) => {
                return bounds.extend([point.long, point.lat])
            }, new LngLatBounds(
                [firstPoint.long, firstPoint.lat],
                [firstPoint.long, firstPoint.lat],
            ))

            map.map?.fitBounds(bounds, {
                padding: 60,
                maxZoom: 10,
            })
        })

        watch(addedPoint, (newValue, oldValue) => {
            if ((newValue && !oldValue) || newValue?.centerMap) {
                map.map?.flyTo({
                    center: [newValue.long, newValue.lat],
                    speed: 1,
                    zoom: newValue.zoom || (newValue.centerMap ? 12 : 6),
                })
            }
        }, {
            immediate: true,
        })
    }

    return {
        init,
        mapPoints,
        selectedPoint,
        addedPoint,
    }
})
