<template>
  <div>
    <h2 class="text-center mb-4">Your Dashboard 🏠</h2>
    
    <p v-if="user" class="text-center text-muted mb-4">
      Logged in as: <strong>{{ user.email }}</strong>
    </p>

    <h4 class="mb-3">📋 My Workouts</h4>

    <div v-if="workouts.length === 0" class="text-center py-5 empty-state">
      <h5>No workouts yet! 💪</h5>
      <p>Go ahead and <router-link to="/add-workout" class="text-decoration-none fw-bold">add your first workout</router-link>!</p>
    </div>

    <div v-for="workout in workouts" :key="workout._id" class="card mb-3">
      <div class="card-body">
        <h5 class="card-title mb-2">{{ workout.name }}</h5>
        <p class="card-text mb-1"><strong>⏱️ Duration:</strong> {{ workout.duration }}</p>
        <p class="card-text mb-2"><strong>📅 Added:</strong> {{ new Date(workout.dateAdded).toLocaleDateString() }}</p>
        <span class="badge me-2" :class="workout.status === 'completed' ? 'badge-completed' : 'badge-pending'">
          {{ workout.status === 'completed' ? '✅ Completed' : '⏳ Pending' }}
        </span>
        <div class="mt-3">
          <button 
            v-if="workout.status !== 'completed'" 
            @click="markComplete(workout._id)" 
            class="btn btn-success btn-sm me-2"
          >
            ✅ Mark Complete
          </button>
          <button @click="editWorkout(workout._id)" class="btn btn-primary btn-sm me-2"> ✏️ Edit</button>
          <button @click="deleteWorkout(workout._id)" class="btn btn-danger btn-sm">🗑️ Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { ref, onMounted } from 'vue';
import api from '../api';

const router = useRouter();

const user = ref(null);
const workouts = ref([]);

const fetchUser = async () => {
  try {
    const res = await api.get('/users/details');
    user.value = res.data.user;
  } catch (err) { console.error(err); }
};

const fetchWorkouts = async () => {
  try {
    const res = await api.get('/workouts/getMyWorkouts');
    workouts.value = res.data.workouts;
  } catch (err) { console.error(err); }
};

const markComplete = async (id) => {
  try {
    await api.patch(`/workouts/completeWorkoutStatus/${id}`);
    await fetchWorkouts();
  } catch (err) { alert(err.response?.data?.error || 'Failed to update'); }
};

const deleteWorkout = async (id) => {
  if (!confirm('⚠️ Delete this workout? This cannot be undone!')) return;
  try {
    await api.delete(`/workouts/deleteWorkout/${id}`);
    await fetchWorkouts();
  } catch (err) { alert(err.response?.data?.error || 'Failed to delete'); }
};

const editWorkout = (id) => {
  router.push(`/update-workout/${id}`);
};

onMounted(() => {
  fetchUser();
  fetchWorkouts();
});
</script>