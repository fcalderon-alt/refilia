import { createRouter, createWebHistory } from 'vue-router'
import login from '../views/login.vue'
import inventario from '../views/inventario.vue'
import registroVentas from '../views/registroVentas.vue'
import guiaEstilo from '../views/guiaEstilo.vue'
import botonVisual from '../views/botonVisual.vue'
import botonFuncional from '../views/botonFuncional.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: login,
    },
    {
      path: '/inventario',
      name: 'inventario',
      component: inventario,
    },
    {
      path: '/registroVentas',
      name: 'registroVentas',
      component: registroVentas,
    },

    {
      path: '/guiaEstilo',
      name: 'guiaEstilo',
      component: guiaEstilo,
    },
    {
      path: '/botonVisual',
      name: 'botonVisual',
      component: botonVisual,
    },
    {
      path: '/botonFuncional',
      name: 'botonFuncional',
      component: botonFuncional,
    },
  ],
})

export default router
