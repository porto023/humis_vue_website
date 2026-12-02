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
        <h4>Faculty &amp; Staff</h4>

        <div class="links">
            <RouterLink :to="{ name: 'new-faculty' }">New Faculty</RouterLink>
            
            <div v-if="isOnNewFacultyRoute" class="indented">
                <RouterLink 
                :to="{ name: 'faculty-details', params: { newFacultyId: person.id } }" 
                v-for="person in newFacultyData"
                v-text="`${person.first_name} ${person.last_name}`">
                </RouterLink>
            </div>

            <RouterLink :to="{ name: 'faculty-listing' }">Faculty Listing</RouterLink>
            <RouterLink :to="{ name: 'staff-listing' }">Staff Listing</RouterLink>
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