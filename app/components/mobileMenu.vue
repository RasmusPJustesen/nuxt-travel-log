<script setup>
const sidebarStore = useSidebarStore()

const open = ref(false)

const topItems = computed(() => sidebarStore.sidebarTopItems)
const middleItems = computed(() => sidebarStore.sidebarItems)
</script>

<template>
    <USlideover
        v-model:open="open"
        side="left"
        title="Travel log"
    >
        <UButton
            icon="i-lucide-menu"
            variant="outline"
            size="sm"
        />

        <template #body>
            <div class="flex flex-col gap-2">
                <UButton
                    v-for="topItem in topItems"
                    :key="topItem.slug"
                    :icon="topItem.icon"
                    :label="topItem.label"
                    :to="topItem.to"
                    class="justify-center"
                    @click="open = false"
                />
            </div>
            <USeparator v-if="middleItems.length" class="my-4" />
            <div v-if="middleItems.length" class="flex flex-col gap-2">
                <UButton
                    v-for="middleItem in middleItems"
                    :key="middleItem.slug"
                    :icon="middleItem.icon"
                    :label="middleItem.label"
                    :to="middleItem.to"
                    class="justify-center"
                    variant="outline"
                    @click="open = false"
                />
            </div>
        </template>
    </USlideover>
</template>
