import type { MapPoint } from "~~/shared/types"

export const useMapStore = defineStore("map", () => {
    const mapPoints = ref<MapPoint[]>([])

    return {
        mapPoints,
    }
})
