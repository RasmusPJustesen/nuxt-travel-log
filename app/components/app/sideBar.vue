<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui"

import { USkeleton } from "#components"
import { isPointSelected } from "~~/server/utils/map-points"

const sidebarStore = useSidebarStore()
const mapStore = useMapStore()
const route = useRoute()

const items = computed<NavigationMenuItem[][]>(() => {
    return [
        sidebarStore.sidebarTopItems.map(topItem => ({
            label: topItem.label,
            icon: topItem.icon,
            to: topItem.to,
            exact: true,
        })),
        sidebarStore.loading
            ? [
                    {
                        slot: "loading" as const,
                    },
                    {
                        slot: "loading" as const,
                    },
                ]
            : sidebarStore.sidebarItems.map(item => ({
                    slot: "location",
                    label: item.label,
                    icon: item.icon,
                    to: item.to,
                    exact: true,
                    mapPoint: item.mapPoint,
                    active: isPointSelected(item.mapPoint, mapStore.selectedPoint) || (route.fullPath === item.to),
                })),
        [
            {
                label: "Sign Out",
                icon: "i-lucide-log-out",
                to: "/sign-out",
                slot: "signout",
            },
        ],
        [
            {
                label: "Close sidebar",
                slot: "toggle",
            },
        ],
    ]
})

const sideBarCollapsed = ref(false)

function toggleSideBar() {
    sideBarCollapsed.value = !sideBarCollapsed.value
    localStorage.setItem("sideBarCollapsed", sideBarCollapsed.value.toString())
}

onMounted(() => {
    sideBarCollapsed.value = localStorage.getItem("sideBarCollapsed") === "true"
})

defineShortcuts({
    alt_s: () => {
        toggleSideBar()
    },
})
</script>

<template>
    <div class="relative max-w-[220px] bg-highlighted m-2 pt-2 rounded-lg" :class="{ 'min-w-[220px]': !sideBarCollapsed }">
        <UNavigationMenu
            :collapsed="sideBarCollapsed"
            orientation="vertical"
            variant="link"
            :items="items"
            tooltip
            :ui="{
                root: `gap-4 ${sideBarCollapsed ? 'px-1' : ''}`,
                list: 'flex flex-col gap-2',
            }"
        >
            <template #loading>
                <USkeleton class="h-6 w-full" />
            </template>
            <template #location="{ item }: { item: NavigationMenuItem }">
                <UButton
                    variant="link"
                    class="p-0 truncate"
                    :color="item.active ? 'primary' : 'neutral'"
                    :label="!sideBarCollapsed ? item.label : undefined"
                    :icon="item.icon"
                    :to="item.to"
                    @mouseenter="mapStore.selectedPoint = item.mapPoint ?? null"
                    @mouseleave="mapStore.selectedPoint = null"
                />
            </template>
            <template #toggle="{ item }: { item: NavigationMenuItem}">
                <UButton
                    :icon="sideBarCollapsed ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'"
                    size="xs"
                    variant="soft"
                    color="primary"
                    class="w-full"
                    :class="{ 'py-2': !sideBarCollapsed }"
                    :label="!sideBarCollapsed ? item.label : undefined"
                    @click="toggleSideBar"
                />
            </template>
            <template #signout="{ item }: { item: NavigationMenuItem }">
                <UButton
                    variant="link"
                    color="error"
                    class="p-0 truncate"
                    :label="!sideBarCollapsed ? item.label : undefined"
                    :icon="item.icon"
                    :to="item.to"
                />
            </template>
        </UNavigationMenu>
        <!--         <div class="absolute right-0 top-[50%] transform -translate-y-[50%] -translate-x-[-50%]">
            <UButton
                :icon="sideBarCollapsed ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'"
                size="xs"
                variant="outline"
                color="primary"
                @click="toggleSideBar"
            />
        </div> -->
    </div>
</template>
