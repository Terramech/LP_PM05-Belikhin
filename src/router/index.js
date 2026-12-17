import { createRouter, createWebHistory } from 'vue-router'

import CatalogPage from '../pages/CatalogPage.vue'
import AccountPage from '../pages/AccountPage.vue'
import AuthorizationPage from '../pages/AuthorizationPage.vue'
import RegistrationPage from '../pages/RegistrationPage.vue'
import ErrorPageForbidden from '../pages/ErrorPageForbidden.vue'
import ErrorPageNotFound from '../pages/ErrorPageNotFound.vue'

const routes = [
  {
    path: '/',
    name: 'Catalog',
    component: CatalogPage
  },
  {
    path: '/account',
    name: 'Account',
    component: AccountPage
  },
  {
    path: '/login',
    name: 'Authorization',
    component: AuthorizationPage
  },
  {
    path: '/register',
    name: 'Registration',
    component: RegistrationPage
  },
  {
    path: '/forbidden',
    name: 'Forbidden',
    component: ErrorPageForbidden
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: ErrorPageNotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router