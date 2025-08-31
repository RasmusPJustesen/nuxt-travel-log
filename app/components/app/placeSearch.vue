<script setup lang="ts">
import type { NominatimResult } from "~~/shared/types"

import z from "zod"

const emit = defineEmits<{
    resultSelected: [result: NominatimResult]
}>()

const input = useTemplateRef("input")

const schema = z.object({
    query: z.string().min(3, "At least 3 characters is required").trim(),
})

const submitting = ref(false)
const searchResults = ref<NominatimResult[]>([])
const hasSearched = ref(false)

const state = reactive({
    query: "",
})

async function onSubmit() {
    submitting.value = true
    hasSearched.value = true
    searchResults.value = []
    try {
        const results = await $fetch("/api/search", {
            method: "GET",
            query: {
                q: state.query,
            },
        })
        searchResults.value = results
    }
    catch (e) {
        console.error("Error fetching search results:", e)
    }
    finally {
        submitting.value = false
    }
}

function setLocation(result: NominatimResult) {
    emit("resultSelected", result)
    searchResults.value = []
    state.query = ""
    hasSearched.value = false
}

defineShortcuts({
    alt_k: () => {
        input.value?.inputRef?.focus()
    },
})
</script>

<template>
    <div>
        <UForm
            :schema="schema"
            :state="state"
            class="space-y-4 mt-4"
            :disabled="submitting"
            @submit="onSubmit"
        >
            <UFormField label="Search for a location" name="query">
                <UButtonGroup class="w-full">
                    <UInput
                        ref="input"
                        v-model="state.query"
                        :loading="submitting"
                        class="w-full"
                        icon="i-lucide-search"
                        placeholder="Search..."
                    >
                        <template #trailing>
                            <UKbd class="hidden md:flex" value="Alt" />
                            <UKbd class="hidden md:flex" value="K" />
                        </template>
                    </UInput>

                    <UButton
                        :disabled="submitting"
                        label="Search"
                        type="submit"
                    />
                </UButtonGroup>
            </UFormField>
        </UForm>
        <div v-if="submitting" class="space-y-4 mt-4 overflow-auto max-h-80 p-1 custom-scrollbar">
            <USkeleton class="h-[72px] w-full" />
            <USkeleton class="h-[72px] w-full" />
            <USkeleton class="h-[72px] w-full" />
        </div>
        <div v-if="!submitting && hasSearched && !searchResults.length" class="mt-4">
            <p class="text-sm text-center">
                No results found
            </p>
        </div>
        <div v-if="!submitting && searchResults.length" class="space-y-4 mt-4 overflow-auto max-h-80 p-1 custom-scrollbar">
            <UCard
                v-for="result in searchResults"
                :key="result.place_id"
                :ui="{
                    body: 'sm:p-3 p-3',
                }"
            >
                <p class="text-sm">
                    {{ result.name }}
                </p>
                <div class="flex justify-end">
                    <UButton
                        variant="outline"
                        color="warning"
                        class="mt-1"
                        size="xs"
                        icon="i-lucide-map-pin"
                        trailing
                        label="Set Location"
                        @click="setLocation(result)"
                    />
                </div>
            </UCard>
        </div>
    </div>
</template>
