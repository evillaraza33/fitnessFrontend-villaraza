<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <h2 class="text-center mb-4">Create Your Account 🏋️</h2>
      
      <form @submit.prevent="register" class="gap-3 d-flex flex-column">
        <input v-model="form.email" type="email" class="form-control form-control-lg" placeholder="📧 Email" required />
        <input v-model="form.password" type="password" class="form-control form-control-lg" placeholder="🔒 Password" required />
        <button type="submit" class="btn btn-primary btn-lg w-100 mt-2">Register</button>
      </form>

      <p v-if="message" class="alert alert-success mt-3 text-center">✅ {{ message }}</p>
      <p v-if="error" class="alert alert-danger mt-3 text-center">❌ {{ error }}</p>

      <p class="text-center mt-4">
        Already have an account? <router-link to="/login" class="text-decoration-none fw-bold">Login here</router-link>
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
const message = ref('');
const error = ref('');

const register = async () => {
  try {
    error.value = '';
    const res = await api.post('/users/register', form.value);
    message.value = res.data.message;
    setTimeout(() => router.push('/login'), 1500);
  } catch (err) {
    error.value = err.response?.data?.error || 'Registration failed';
  }
};
</script>