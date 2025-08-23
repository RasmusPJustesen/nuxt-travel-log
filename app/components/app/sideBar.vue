<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui"

import { USkeleton } from "#components"

const sidebarStore = useSidebarStore()

const items = computed<NavigationMenuItem[][]>(() => {
    return [
        [
            {
                label: "Locations",
                icon: "i-lucide-map",
                to: "/dashboard",
                exact: true,
            },
            {
                label: "Add locations",
                icon: "i-lucide-plus",
                to: "/dashboard/add",
                exact: true,
            },
        ],
        sidebarStore.loading
            ? [
                    {
                        slot: "loading" as const,
                    },
                    {
                        slot: "loading" as const,
                    },
                ]
            : (sidebarStore.sidebarItems.length > 0
                    ? sidebarStore.sidebarItems.map(item => ({
                            label: item.label,
                            icon: item.icon,
                            to: item.to,
                            exact: true,
                        }))
                    : []),
        [
            {
                label: "Sign Out",
                icon: "i-lucide-log-out",
                to: "/sign-out",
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
</script>

<template>
    <div class="relative dark:bg-neutral-950/70 bg-neutral-200 max-w-[180px]" :class="{ 'min-w-[180px]': !sideBarCollapsed }">
        <UNavigationMenu
            :collapsed="sideBarCollapsed"
            orientation="vertical"
            variant="link"
            :items="items"
            tooltip
            :ui="{
                root: 'gap-4',
                list: 'flex flex-col gap-2',
            }"
        >
            <template #loading>
                <USkeleton class="h-6 w-full" />
            </template>
        </UNavigationMenu>
        <div class="absolute right-0 top-[50%] transform -translate-y-[50%] -translate-x-[-50%]">
            <UButton
                :icon="sideBarCollapsed ? 'i-lucide-chevron-right' : 'i-lucide-chevron-left'"
                size="xs"
                variant="outline"
                color="neutral"
                @click="toggleSideBar"
            />
        </div>
    </div>
</template>
