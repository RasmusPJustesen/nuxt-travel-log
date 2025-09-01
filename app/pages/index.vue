<script setup lang="ts">
const authStore = useAuthStore()
</script>

<template>
    <div>
        <section class="text-center p-8 min-h-96">
            <h1 class="text-4xl font-bold">
                Travel Log
            </h1>
            <p>Keep track of your journeys</p>
            <AuthButton v-if="!authStore.user" class="mt-4" />
            <UButton
                v-else
                label="View your map"
                class="mt-4"
                to="/dashboard"
            />
        </section>
    </div>
</template>
