<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <header class="dark:bg-neutral-950/70 bg-neutral-200">
            <AppNavBar />
        </header>
        <main class="flex-1 flex flex-col">
            <slot />
        </main>
    </div>
</template>
