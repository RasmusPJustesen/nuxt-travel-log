import type { SelectLocationWithLogs } from "~~/server/lib/db/schema"
import type { MapPoint } from "~~/shared/types"

import { createMapPointFromLocation } from "~~/server/utils/map-points"

const listLocationsInSidebar = new Set(["dashboard", "dashboard-add"])
const listCurrentLocationInSidebar = new Set(["dashboard-location-slug", "dashboard-location-slug-edit", "dashboard-location-slug-add"])

export const useLocationStore = defineStore("location", () => {
    const route = useRoute()

    const { data: locations, status: locationsStatus, refresh: refreshLocations,
    } = useLazyFetch("/api/locations")

    const locationUrlWithSlug = computed(() => `/api/locations/${route.params.slug}`)

    const { data: currentLocation, status: currentLocationStatus, error: currentLocationError, refresh: refreshCurrentLocation,
    } = useLazyFetch<SelectLocationWithLogs>(locationUrlWithSlug, {
        immediate: false,
        watch: false,
    })

    const sidebarStore = useSidebarStore()
    const mapStore = useMapStore()

    effect(() => {
        if (locations.value && listLocationsInSidebar.has(route.name?.toString() || "")) {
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
        else if (currentLocation.value && listCurrentLocationInSidebar.has(route.name?.toString() || "")) {
            sidebarStore.sidebarItems = []
            mapStore.mapPoints = [currentLocation.value]
        }
        sidebarStore.loading = locationsStatus.value === "pending"
    })

    return {
        locations,
        locationsStatus,
        refreshLocations,
        currentLocation,
        currentLocationStatus,
        currentLocationError,
        refreshCurrentLocation,
    }
})
