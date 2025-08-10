<template>
  <nav class="navbar">
    <div class="navbar-content">
      <div class="navbar-brand">
        <router-link to="/dashboard" class="brand-link">
          <h2>SAFT Tracker</h2>
        </router-link>
      </div>

      <div class="navbar-actions">
        <span class="user-info">{{ userDisplay }}</span>
        <Button
          label="Logout"
          icon="pi pi-sign-out"
          class="p-button-outlined p-button-sm"
          @click="handleLogout"
        />
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'primevue/usetoast'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const userDisplay = computed(() => {
  if (authStore.user?.firstName && authStore.user?.lastName) {
    return `${authStore.user.firstName} ${authStore.user.lastName}`
  }
  return authStore.user?.email || 'User'
})

const handleLogout = () => {
  authStore.logout()
  toast.add({ severity: 'info', summary: 'Logged Out', detail: 'You have been logged out successfully' })
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: white;
  border-bottom: 1px solid #e5e7eb;
  z-index: 1000;
  height: 64px;
  display: flex;
  align-items: center;
}

.navbar-content {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand-link {
  text-decoration: none;
  color: inherit;
}

.brand-link h2 {
  margin: 0;
  color: #1f2937;
  font-weight: 700;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-info {
  color: #6b7280;
  font-size: 0.875rem;
}
</style>
