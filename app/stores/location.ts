export const useLocationStore = defineStore("location", () => {
    const { data: locations, status, refresh } = useLazyFetch("/api/locations")

    const sidebarStore = useSidebarStore()
    const mapStore = useMapStore()

    effect(() => {
        if (locations.value) {
            sidebarStore.loading = false
            sidebarStore.sidebarItems = locations.value.map(location => ({
                id: `location-${location.id}`,
                label: location.name,
                icon: "i-lucide-map-pin",
                to: `#`,
                location,
            }))
            mapStore.mapPoints = locations.value
        }
        sidebarStore.loading = status.value === "pending"
    })

    return {
        locations,
        status,
        refresh,
    }
})
