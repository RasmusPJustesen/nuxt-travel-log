<script setup lang="ts">
defineProps<{
    title: string
    description: string
    confirmationLabel: string
    cancelLabel: string
    loading: boolean
}>()
const emit = defineEmits<{
    close: []
    update: []
}>()
const open = defineModel<boolean>("open")
</script>

<template>
    <UModal
        v-model:open="open"
        :title="title"
    >
        <template #description>
            <p>Deleting this location will also delete all of the associated logs.</p>
            <p>This action cannot be undone.</p>
        </template>
        <template #footer>
            <div class="flex justify-between w-full">
                <UButton
                    :label="cancelLabel"
                    variant="subtle"
                    color="neutral"
                    @click="emit('close')"
                />
                <UButton
                    :label="confirmationLabel"
                    variant="subtle"
                    color="error"
                    :loading="loading"
                    @click="emit('update')"
                />
            </div>
        </template>
    </UModal>
</template>
