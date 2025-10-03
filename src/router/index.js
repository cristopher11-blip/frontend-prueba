import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Products from '../views/Products.vue'
import ProductDetail from '../views/ProductDetail.vue'
import ProductForm from '../views/ProductForm.vue'
import auth from '../services/auth'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/products', component: Products },
  { path: '/products/:id', component: ProductDetail, props: true },
  { path: '/create', component: ProductForm },
  { path: '/edit/:id', component: ProductForm, props: true },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 👮 Protege rutas si no hay login
router.beforeEach((to, from, next) => {
  if (to.path !== '/login' && !auth.isAuthenticated()) {
    next('/login')
  } else {
    next()
  }
})

export default router
