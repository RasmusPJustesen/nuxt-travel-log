import type { MapPoint } from "#shared/types"
import type { RouteLocationRaw } from "vue-router"

export type SidebarItem = {
    id: string
    slug?: string
    label: string
    icon: string
    to?: RouteLocationRaw
    mapPoint?: MapPoint | null
}

export const useSidebarStore = defineStore("sidebar", () => {
    const sidebarItems = ref<SidebarItem[]>([])
    const sidebarTopItems = ref<SidebarItem[]>([])
    const loading = ref(false)

    return {
        sidebarItems,
        sidebarTopItems,
        loading,
    }
})
