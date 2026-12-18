<script setup>
import {ref} from "vue"
const props = defineProps({
    ErrorMessage: {
        message: String
    }
})
</script>
<template>
    <article>
        <img src="" alt="">
        <h3>{{ ErrorMessage.message }}</h3>
    </article>
</template>
<style scoped></style>