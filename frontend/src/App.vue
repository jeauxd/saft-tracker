<template>
  <div id="app">
    <Navbar v-if="isAuthenticated" />
    <main :class="{ 'with-navbar': isAuthenticated }">
      <router-view />
    </main>
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Navbar from '@/components/Navbar.vue'

const authStore = useAuthStore()

const isAuthenticated = computed(() => authStore.isAuthenticated)

onMounted(() => {
  authStore.initializeAuth()
})
</script>

<style>
#app {
  min-height: 100vh;
  background: #f3f4f6;
}

main {
  min-height: 100vh;
}

main.with-navbar {
  padding-top: 4rem;
}

.w-full {
  width: 100%;
}
</style>
