<template>
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-5">
      <h2 class="text-center mb-4">✏️ Edit Workout</h2>
      
      <form @submit.prevent="updateWorkout" class="gap-3 d-flex flex-column">
        <input 
          v-model="form.name" 
          type="text" 
          class="form-control form-control-lg" 
          placeholder="🏷️ Workout Name" 
          required 
        />
        <input 
          v-model="form.duration" 
          type="text" 
          class="form-control form-control-lg" 
          placeholder="⏱️ Duration" 
          required 
        />
        <button type="submit" class="btn btn-primary btn-lg w-100 mt-2">💾 Update Workout</button>
      </form>

      <p v-if="success" class="alert alert-success mt-3 text-center">✅ Workout updated successfully!</p>
      <p v-if="error" class="alert alert-danger mt-3 text-center">❌ {{ error }}</p>

      <p class="text-center mt-4">
        <router-link to="/dashboard" class="text-decoration-none fw-bold">← Back to Dashboard</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../api';
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
const workoutId = route.params.id;

const form = ref({ name: '', duration: '' });
const success = ref(false);
const error = ref('');

// Load existing workout data when page opens
const fetchWorkout = async () => {
  try {
    // Get all workouts then find the one we need
    const res = await api.get('/workouts/getMyWorkouts');
    const workout = res.data.workouts.find(w => w._id === workoutId);
    if (workout) {
      form.value.name = workout.name;
      form.value.duration = workout.duration;
    }
  } catch (err) {
    error.value = 'Failed to load workout';
  }
};

// Submit update
const updateWorkout = async () => {
  success.value = false;
  error.value = '';
  try {
    await api.patch(`/workouts/updateWorkout/${workoutId}`, form.value);
    success.value = true;
    setTimeout(() => router.push('/dashboard'), 1200);
  } catch (err) {
    error.value = err.response?.data?.error || 'Failed to update workout';
  }
};

onMounted(() => {
  fetchWorkout();
});
</script>