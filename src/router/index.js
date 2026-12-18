import { createRouter, createWebHistory } from 'vue-router'

import CatalogPage from '../pages/CatalogPage.vue'
import AccountPage from '../pages/AccountPage.vue'
import AuthorizationPage from '../pages/AuthorizationPage.vue'
import RegistrationPage from '../pages/RegistrationPage.vue'
import ErrorPageForbidden from '../pages/ErrorPageForbidden.vue'
import ErrorPageNotFound from '../pages/ErrorPageNotFound.vue'
import AdminPanel from '../pages/adminPanel.vue'
import AdminStats from '../pages/admin/AdminStats.vue'
import AdminOrderControl from '../pages/admin/AdminOrderControl.vue'
import AdminProductControl from '../pages/admin/AdminProductControl.vue'
import UserOrdersPage from '@/pages/account/userOrdersPage.vue'
import AccountAbout from '@/pages/account/AccountAbout.vue'
import UserCartPage from '@/pages/account/UserCartPage.vue'
import AccountDeliverer from '@/pages/account/AccountDeliverer.vue'

const routes = [
  {
    path: '/',
    component: CatalogPage
  },
  {
    path: '/user',
    component: AccountPage,
    children: [
      {
        path: '/user',
        component: AccountAbout,
      },
      {
        path: 'cart',
        component: UserCartPage,
      },
      {
        path: 'orders',
        component: UserOrdersPage
      },
      {
        path: 'delivery_account',
        component: AccountDeliverer
      }
    ]
  },
  {
    path: '/login',
    component: AuthorizationPage
  },
  {
    path: '/register',
    component: RegistrationPage
  },
  {
      path: '/admin',
      component: AdminPanel,
      children: [
        {
          path: '/admin',
          component: AdminStats,
        },
        {
          path: 'product_control',
          component: AdminProductControl,
        },
        {
          path: 'order_control',
          component: AdminOrderControl,
        },
      ],
  },
  {
    path: '/forbidden',
    component: ErrorPageForbidden
  },
  {
    path: '/:pathMatch(.*)*',
    component: ErrorPageNotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router