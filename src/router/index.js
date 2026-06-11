import { createRouter, createWebHistory } from 'vue-router'
import Desktop from '../views/Desktop.vue'
import Launcher from '../views/Launcher.vue'
import ToolPage from '../views/ToolPage.vue'

const routes = [
  { path: '/', name: 'Desktop', component: Desktop },
  { path: '/launcher', name: 'Launcher', component: Launcher },
  { path: '/tools/:name', name: 'ToolPage', component: ToolPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
