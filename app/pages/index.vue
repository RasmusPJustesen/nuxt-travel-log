<script setup lang="ts">
function handleClick() {
    useToast().add({
        title: "Notified!",
        description: "We will let you know when the cool stuff is public!",
        color: "success",
    })
}
</script>

<template>
    <div class="text-center">
        <h1>Something cool is happening...</h1>
        <UButton
            label="Notify me!"
            class="mt-4"
            @click="handleClick"
        />
    </div>
</template>
