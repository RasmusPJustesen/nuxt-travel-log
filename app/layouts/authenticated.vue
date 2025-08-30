<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <header class="dark:bg-elevated/40 bg-muted m-2 mb-0 rounded-lg">
            <AppNavBar />
        </header>
        <main class="flex-1 flex flex-col">
            <slot />
        </main>
    </div>
</template>
