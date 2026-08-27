import { createApp } from 'vue';
import { createRouter, createWebHashHistory } from 'vue-router';

// ✅ Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// ✅ Import OUR custom CSS
import './style.css';

import App from './App.vue';
import Register from './components/Register.vue';
import Login from './components/Login.vue';
import Dashboard from './components/Dashboard.vue';
import AddWorkout from './components/AddWorkout.vue';
import UpdateWorkout from './components/UpdateWorkout.vue';

const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/register', component: Register },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/update-workout/:id', component: UpdateWorkout, meta: { requiresAuth: true }},
  { path: '/add-workout', component: AddWorkout, meta: { requiresAuth: true } }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

// Route Guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token) {
    next('/login');
  } else {
    next();
  }
});

createApp(App).use(router).mount('#app');