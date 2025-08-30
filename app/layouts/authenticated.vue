<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <div class="flex flex-shrink-0">
            <div class="flex md:hidden items-center justify-center dark:bg-elevated/40 bg-muted m-2 mr-0 mb-0 p-2 rounded-lg">
                <MobileMenu />
            </div>
            <header class="dark:bg-elevated/40 bg-muted m-2 mb-0 rounded-lg flex-1">
                <AppNavBar />
            </header>
        </div>
        <main class="flex-1 flex flex-col">
            <slot />
        </main>
    </div>
</template>
