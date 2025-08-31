<script setup lang="ts">
import type { CalendarDate } from "@internationalized/date"

import { DateFormatter } from "@internationalized/date"

const modelStart = defineModel<CalendarDate | undefined>("start")
const modelEnd = defineModel<CalendarDate | undefined>("end")

const df = new DateFormatter("en-US", {
    dateStyle: "medium",
})

const modelValue = computed({
    get() {
        return {
            start: modelStart.value,
            end: modelEnd.value,
        }
    },
    set(value) {
        modelStart.value = value.start
        modelEnd.value = value.end
    },
})

const modelStartDateStringFormat = computed<string | undefined>(() => {
    if (modelStart.value === undefined)
        return undefined
    const date = modelStart.value.toDate("UTC")
    return df.format(date)
})

const modelEndDateStringFormat = computed<string | undefined>(() => {
    if (modelEnd.value === undefined)
        return undefined
    const date = modelEnd.value.toDate("UTC")
    return df.format(date)
})
</script>

<template>
    <UPopover>
        <UButton
            class="w-full"
            color="neutral"
            variant="subtle"
            icon="i-lucide-calendar"
        >
            <template v-if="modelStartDateStringFormat">
                <template v-if="modelEndDateStringFormat">
                    {{ modelStartDateStringFormat }}
                    -
                    {{ modelEndDateStringFormat }}
                </template>
                <template v-else>
                    {{ modelStartDateStringFormat }}
                </template>
            </template>
            <template v-else>
                Pick a date
            </template>
        </UButton>

        <template #content>
            <UCalendar
                v-model="modelValue"
                class="p-2"
                :number-of-months="2"
                range
                :week-starts-on="1"
                :fixed-weeks="false"
            />
        </template>
    </UPopover>
</template>
