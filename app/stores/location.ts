import type { MapPoint } from "~~/shared/types"

import { createMapPointFromLocation } from "~~/server/utils/map-points"

export const useLocationStore = defineStore("location", () => {
    const { data: locations, status, refresh } = useLazyFetch("/api/locations")

    const sidebarStore = useSidebarStore()
    const mapStore = useMapStore()

    effect(() => {
        if (locations.value) {
            const mapPoints: MapPoint[] = []
            const sidebarItems: SidebarItem[] = []

            locations.value.forEach((location) => {
                const mapPoint = createMapPointFromLocation(location)
                sidebarItems.push({
                    id: `location-${location.id}`,
                    slug: location.slug,
                    label: location.name,
                    icon: "i-lucide-map-pin",
                    to: `/dashboard/location/${location.slug}`,
                    mapPoint,
                })
                mapPoints.push(mapPoint)
            })

            sidebarStore.loading = false
            sidebarStore.sidebarItems = sidebarItems
            mapStore.mapPoints = mapPoints
        }
        sidebarStore.loading = status.value === "pending"
    })

    return {
        locations,
        status,
        refresh,
    }
})
