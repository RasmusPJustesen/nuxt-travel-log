<script setup lang="ts">

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <header>
            <AppNavBar />
        </header>
        <UContainer as="main">
            <slot />
        </UContainer>
    </div>
</template>
