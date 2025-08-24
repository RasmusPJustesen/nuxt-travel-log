import type { MapPoint } from "~~/shared/types"

export type SidebarItem = {
    id: string
    label: string
    icon: string
    to?: string
    location?: MapPoint | null
}

export const useSidebarStore = defineStore("sidebar", () => {
    const sidebarItems = ref<SidebarItem[]>([])
    const loading = ref(false)

    return {
        sidebarItems,
        loading,
    }
})
