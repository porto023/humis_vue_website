<script setup>
import FacultyContactCard from './FacultyContactCard.vue';
import FacultyStaffData from '@/data/faculty-staff-data.js';
import { ref } from 'vue';

const props = defineProps( {
    type: {
        type: String,
        required: true,
    }
})

const name = ref('')

</script>

<template>
<h5>{{ props.type }} Listing</h5>

<p>Value of name variable: {{ name }}</p>

<label>
    Search by name: 
    <input type="text" v-model="name"/>
</label>

<FacultyContactCard
    v-for="person in FacultyStaffData
    .filter(item => item.type === props.type
        && (
            item.first_name.toLowerCase().includes(name) ||
            item.last_name.toLowerCase().includes(name)
        )
    )"
    :their-info="person"/>
</template>

<style scoped>
/* @media screen and (width < 700px) {
    .faculty-contact-card {
        font-size: 1rem;

    }
} */
</style>