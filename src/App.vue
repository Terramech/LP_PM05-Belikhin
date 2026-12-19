<script setup>
import Header from './components/Header.vue';
const user = defineProps({
    name: String,
    role: String,
})

// const roles = ["admin", "deliverer", "user", "guest"]

</script>
<template>
  <Header>
    
  </Header>
  <main>
    <div style="margin-top: 50px;"></div>
    <RouterView />

  </main>
  <footer>

  </footer>
</template>

<style scoped>
</style>
