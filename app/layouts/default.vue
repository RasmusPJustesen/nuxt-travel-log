<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <header>
            <AppNavBar />
        </header>
        <UContainer as="main" class="flex-1">
            <slot />
        </UContainer>
    </div>
</template>
