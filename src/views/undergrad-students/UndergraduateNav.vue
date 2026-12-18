<script setup>
import { useRoute } from 'vue-router';
import newFacultyData from '@/data/new-faculty-data';
import { computed } from 'vue';

const route = useRoute();

const isOnNewFacultyRoute = computed(() => {
    return route.name === 'new-faculty' || route.name === 'faculty-details';
    // if current route IS EITHER new-faculty OR faculty-details, THEn return "true"
    // if current route is NOT new-faculty OR faculty-details, THEN return "false"
})
</script>

<template>
    <section class="faculty-nav">

        <div class="links">
            <RouterLink :to="{ name: 'advising' }">Advising</RouterLink>
            <RouterLink :to="{ name: 'requirements' }">Requirements</RouterLink>
            <RouterLink :to="{ name: 'scholarships' }">Scholarships</RouterLink>
            <RouterLink :to="{ name: 'graduation' }">Graduation</RouterLink>
            <RouterLink :to="{ name: 'handbook' }">Handbook</RouterLink>
            <RouterLink :to="{ name: 'student-advisory-committee' }">Student Advisory Committee</RouterLink>
            <RouterLink :to="{ name: 'phi-alpha-theta' }">Phi Alpha Theta</RouterLink>

        </div>
    </section>
</template>

<style scoped>
section.faculty-nav {
    div.links {
        display: flex;
        flex-direction: column;
        font-size: 0.75rem;
        gap: 5px;
        
        a {
            color: black;
            text-decoration: none;

            &:hover {
                text-decoration: underline;
            }

            &.router-link-exact-active {
                font-weight: bold;
            }
        }

        .indented {
            margin-left: 1rem;
            display: flex;
            flex-direction: column;
            gap: 5px;

            a {
                color: var(--redAccent);
            }
        }
    }
}
</style>