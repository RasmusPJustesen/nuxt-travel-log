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
            }))
            mapStore.mapPoints = locations.value.map(location => ({
                id: location.id,
                label: location.name,
                description: location.description,
                lat: location.lat,
                long: location.long,
            }))
        }
        sidebarStore.loading = status.value === "pending"
    })

    return {
        locations,
        status,
        refresh,
    }
})
