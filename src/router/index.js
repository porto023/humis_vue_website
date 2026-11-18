import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from '@/views/HumisHomepage.vue'
import AboutUs from '../views/AboutUs.vue'
import ContactUs from '@/views/ContactUs.vue'
import FacultyAndStaffLandingPage from '@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue'
import FacultyListing from '@/views/faculty-and-staff/FacultyListing.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HumisHomepage,
      meta: {
        PrettyName: 'Home Page',
        HideMe: true,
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
    {
      path: '/faculty-and-staff',
      name: 'faculty-and-staff',
      component: FacultyAndStaffLandingPage,
      children: [
        /*this page's child routes/pages*/
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,

        }
      ],
      meta: {
        PrettyName: 'Faculty & Staff'
      },
    },
  ],
})

export default router
