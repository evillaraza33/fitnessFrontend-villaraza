<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <h2 class="text-center mb-4">Welcome Back! 💪</h2>
      
      <form @submit.prevent="login" class="gap-3 d-flex flex-column">
        <input v-model="form.email" type="email" class="form-control form-control-lg" placeholder="📧 Email" required />
        <input v-model="form.password" type="password" class="form-control form-control-lg" placeholder="🔒 Password" required />
        <button type="submit" class="btn btn-primary btn-lg w-100 mt-2">Login</button>
      </form>

      <p v-if="error" class="alert alert-danger mt-3 text-center">❌ {{ error }}</p>

      <p class="text-center mt-4">
        Don't have an account? <router-link to="/register" class="text-decoration-none fw-bold">Register here</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../api';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({ email: '', password: '' });
const error = ref('');

const login = async () => {
  try {
    error.value = '';
    const res = await api.post('/users/login', form.value);
    localStorage.setItem('token', res.data.access);
    router.push('/dashboard');
  } catch (err) {
    error.value = err.response?.data?.error || 'Login failed';
  }
};
</script>