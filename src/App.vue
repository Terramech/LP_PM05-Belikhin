<script setup>
import Header from './components/Header.vue';
import CatalogPage from './pages/CatalogPage.vue';
import RegistrationPage from './pages/RegistrationPage.vue';
import AuthorizationPage from './pages/AuthorizationPage.vue';
import ErrorPageForbidden from './pages/ErrorPageForbidden.vue';
import ErrorPageNotFound from './pages/ErrorPageNotFound.vue';
</script>
<template>
  <Header>
    
  </Header>
  <main>
    <div style="margin-top: 50px;"></div>
    <!-- <CatalogPage /> -->
    <RegistrationPage />
     <!-- <AuthorizationPage /> -->
      <!-- <ErrorPageForbidden/> -->

  </main>
  <footer>

  </footer>
</template>

<style scoped>
</style>
