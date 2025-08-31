<script setup lang="ts">
import type { CalendarDate } from "@internationalized/date"

const model = defineModel<CalendarDate | undefined>()
</script>

<template>
    <UCalendar v-model="model" />
</template>
