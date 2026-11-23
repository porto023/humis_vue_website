<script setup>
import FacultyContactCard from './FacultyContactCard.vue';
import FacultyStaffData from '@/data/faculty-staff-data.js';

const props = defineProps( {
    type: {
        type: String,
        required: true,
    }
})

</script>

<template>
<FacultyContactCard
    v-for="person in FacultyStaffData.filter(item => item.type === 'staff')"
    :their-info="person"/>
</template>

<style scoped>

</style>