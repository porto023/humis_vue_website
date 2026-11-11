import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from '@/views/HumisHomepage.vue'
import AboutUs from '../views/AboutUs.vue'
import ContactUs from '@/views/ContactUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        PrettyName: 'Home Page'
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
      meta: {
        PrettyName: 'About Us'
      },
    },
    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
      meta: {
        PrettyName: 'Contact Us'
      },
    },
  ],
})

export default router
