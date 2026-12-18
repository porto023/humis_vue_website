import { createRouter, createWebHistory } from 'vue-router'

import HumisHomepage from '@/views/HumisHomepage.vue'
import AboutUs from '../views/AboutUs.vue'
import ContactUs from '@/views/ContactUs.vue'
import FacultyAndStaffLandingPage from '@/views/faculty-and-staff/FacultyAndStaffLandingPage.vue'
import FacultyListing from '@/views/faculty-and-staff/FacultyListing.vue'
import StaffListing from '@/views/faculty-and-staff/StaffListing.vue'
import NewFaculty from '@/views/faculty-and-staff/NewFaculty.vue'
import FacultyDetails from '@/views/faculty-and-staff/FacultyDetails.vue'
import Advising from '@/views/undergrad-students/Advising.vue'
import Requirements from '@/views/undergrad-students/Requirements.vue'
import Scholarships from '@/views/undergrad-students/Scholarships.vue'
import Graduation from '@/views/undergrad-students/Graduation.vue'
import Handbook from '@/views/undergrad-students/Handbook.vue'
import StudentAdvisoryCommittee from '@/views/undergrad-students/StudentAdvisoryCommittee.vue'
import PhiAlphaTheta from '@/views/undergrad-students/PhiAlphaTheta.vue'
import UndergraduateStudentsLandingPage from '@/views/undergrad-students/UndergraduateStudentsLandingPage.vue'
import UndergraduateStudentsHome from '@/views/undergrad-students/UndergraduateStudentsHome.vue'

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
      redirect: { name: 'faculty-details', params: { newFacultyId: '1' }},
      children: [
        /*this page's child routes/pages*/
        {
          path: '',
          redirect: { name: 'faculty-details' }
        },
        {
          path: 'faculty-listing',
          name: 'faculty-listing',
          component: FacultyListing,
        },
        {
          path: 'staff-listing',
          name: 'staff-listing',
          component: StaffListing,
        },
        {
          path: 'new-faculty',
          name: 'new-faculty',
          component: NewFaculty,
          redirect: { name: 'faculty-details', params: { newFacultyId: '1' }},
        },
        {
          path: 'faculty-details/:newFacultyId',
          name: 'faculty-details',
          component: FacultyDetails,
        },
      ],
      meta: {
        PrettyName: 'Faculty & Staff'
      },
    },
    {
      path: '/undergraduate-students',
      name: 'undergraduate-students',
      component: UndergraduateStudentsLandingPage,
      redirect: { name: 'undergrad-home' },
      children: [
        /*this page's child routes/pages*/
        {
          path: 'home',
          name: 'undergrad-home',
          component: UndergraduateStudentsHome,
          meta: {
            HideMe: true,
          }
        },
        {
          path: 'advising',
          name: 'advising',
          component: Advising,
        },
        {
          path: 'requirements',
          name: 'requirements',
          component: Requirements,
        },
        {
          path: 'scholarships',
          name: 'scholarships',
          component: Scholarships,
        },
        {
          path: 'graduation',
          name: 'graduation',
          component: Graduation,
        },
        {
          path: 'handbook',
          name: 'handbook',
          component: Handbook,
        },
        {
          path: 'student-advisory-committee',
          name: 'student-advisory-committee',
          component: StudentAdvisoryCommittee,
        },
        {
          path: 'phi-alpha-theta',
          name: 'phi-alpha-theta',
          component: PhiAlphaTheta,
        },
      ],
      meta: {
        PrettyName: 'Undergraduate Students'
      },
    },
  ],
})

export default router
