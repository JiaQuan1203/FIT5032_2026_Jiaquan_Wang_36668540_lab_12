<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { authenticate } from '../auth'
import AccessDeniedView from './AccessDeniedView.vue'

const username = ref('')
const password = ref('')
const errorMessage = ref('')
const route = useRoute()
const router = useRouter()

const handleLogin = () => {
  if (authenticate(username.value, password.value)) {
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/about'
    router.push(redirect)
  } else {
    errorMessage.value = 'Invalid username or password.'
  }
}
</script>

<template>
  <div class="login mx-auto" style="max-width: 420px">
    <AccessDeniedView v-if="route.query.denied === 'true'" />

    <h1 class="text-center">Member Login</h1>
    <form @submit.prevent="handleLogin">
      <div class="mb-3">
        <label for="login-username" class="form-label">Username</label>
        <input
          id="login-username"
          v-model="username"
          type="text"
          class="form-control"
          autocomplete="username"
          required
        />
      </div>

      <div class="mb-3">
        <label for="login-password" class="form-label">Password</label>
        <input
          id="login-password"
          v-model="password"
          type="password"
          class="form-control"
          autocomplete="current-password"
          required
        />
      </div>

      <div v-if="errorMessage" class="alert alert-danger" role="alert">
        {{ errorMessage }}
      </div>

      <button type="submit" class="btn btn-primary w-100">Login</button>
      <p class="mt-3 text-center text-muted">Username: admin | Password: library123</p>
    </form>
  </div>
</template>
