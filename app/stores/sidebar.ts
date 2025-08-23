export type SidebarItem = {
    id: string
    label: string
    icon: string
    to?: string
}

export const useSidebarStore = defineStore("sidebar", () => {
    const sidebarItems = ref<SidebarItem[]>([])
    const loading = ref(false)

    return {
        sidebarItems,
        loading,
    }
})
