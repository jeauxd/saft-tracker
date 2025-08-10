<template>
  <div class="auth-container">
    <Card class="auth-card">
      <template #title>
        <h2>Create SAFT Tracker Account</h2>
      </template>

      <template #content>
        <form @submit.prevent="handleRegister" class="auth-form">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <InputText
                id="firstName"
                v-model="form.firstName"
                class="w-full"
              />
            </div>

            <div class="form-group">
              <label for="lastName">Last Name</label>
              <InputText
                id="lastName"
                v-model="form.lastName"
                class="w-full"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email *</label>
            <InputText
              id="email"
              v-model="form.email"
              type="email"
              required
              class="w-full"
              :class="{ 'p-invalid': errors.email }"
            />
            <small v-if="errors.email" class="p-error">{{ errors.email }}</small>
          </div>

          <div class="form-group">
            <label for="password">Password *</label>
            <InputText
              id="password"
              v-model="form.password"
              type="password"
              required
              class="w-full"
              :class="{ 'p-invalid': errors.password }"
            />
            <small v-if="errors.password" class="p-error">{{ errors.password }}</small>
            <small class="p-help">Minimum 6 characters</small>
          </div>

          <Button
            type="submit"
            label="Create Account"
            class="w-full"
            :loading="loading"
          />

          <div class="auth-links">
            <router-link to="/login">Already have an account? Sign in</router-link>
          </div>
        </form>
      </template>
    </Card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'primevue/usetoast'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  password: ''
})

const errors = ref({
  email: '',
  password: ''
})

const loading = ref(false)

const handleRegister = async () => {
  loading.value = true
  errors.value = { email: '', password: '' }

  const result = await authStore.register(form.value)

  if (result.success) {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Account created successfully' })
    router.push('/dashboard')
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: result.error })
    if (result.error.includes('email')) {
      errors.value.email = result.error
    } else if (result.error.includes('password')) {
      errors.value.password = result.error
    }
  }

  loading.value = false
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.auth-card {
  width: 100%;
  max-width: 450px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.auth-links {
  text-align: center;
  margin-top: 1rem;
}

.auth-links a {
  color: var(--primary-color);
  text-decoration: none;
}

.auth-links a:hover {
  text-decoration: underline;
}

label {
  font-weight: 600;
  color: #374151;
}

.w-full {
  width: 100%;
}
</style>
