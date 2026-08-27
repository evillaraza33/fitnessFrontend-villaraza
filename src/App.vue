<template>
  <div class="container py-4">
    <header class="text-center mb-5">
      <h1 class="logo mb-3">💪 Fitness Tracker</h1>
      <nav v-if="isLoggedIn" class="nav justify-content-center gap-2">
        <router-link to="/dashboard" class="nav-link px-3">Dashboard</router-link>
        <router-link to="/add-workout" class="nav-link px-3">Add Workout</router-link>
        <button @click="logout" class="btn btn-outline-light btn-sm ms-2">Logout</button>
      </nav>
    </header>

    <div class="content-card p-4 p-md-5">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const isLoggedIn = computed(() => !!localStorage.getItem('token'));

const logout = () => {
  localStorage.removeItem('token');
  router.push('/login');
};
</script>