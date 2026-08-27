<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <h2 class="text-center mb-4">Add New Workout 🏋️</h2>
      
      <form @submit.prevent="addWorkout" class="gap-3 d-flex flex-column">
        <input v-model="form.name" type="text" class="form-control form-control-lg" placeholder="🏷️ Workout Name (e.g. Morning Run)" required />
        <input v-model="form.duration" type="text" class="form-control form-control-lg" placeholder="⏱️ Duration (e.g. 30 minutes)" required />
        <button type="submit" class="btn btn-primary btn-lg w-100 mt-2">💾 Save Workout</button>
      </form>

      <p v-if="success" class="alert alert-success mt-3 text-center">✅ Workout added successfully!</p>
      <p v-if="error" class="alert alert-danger mt-3 text-center">❌ {{ error }}</p>

      <p class="text-center mt-4">
        <router-link to="/dashboard" class="text-decoration-none fw-bold">← Back to Dashboard</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../api';
import { useRouter } from 'vue-router';

const router = useRouter();
const form = ref({ name: '', duration: '' });
const success = ref(false);
const error = ref('');

const addWorkout = async () => {
  success.value = false;
  error.value = '';
  try {
    await api.post('/workouts/addWorkout', form.value);
    success.value = true;
    form.value = { name: '', duration: '' };
    setTimeout(() => router.push('/dashboard'), 1200);
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to add workout';
  }
};
</script>