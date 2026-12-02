<script setup>
import { useRoute } from 'vue-router';
import newFacultyData from '@/data/new-faculty-data';
import { ref, watch } from 'vue';

const route = useRoute()
// const facultyMember = newFacultyData.find(person => person.id == route.params.newFacultyId )

const facultyMember = ref(null)

const loadFaculty = async (id) => {
    facultyMember.value = newFacultyData.find(faculty => faculty.id === Number(id)) ?? null
}

console.log('what is the value of facultyMember? ', facultyMember.value)

watch(
    () => route.params.newFacultyId,
    (id) => loadFaculty(id),
    {immediate: true}
)
</script>

<template>
    <h1>New faculty</h1>

    <div v-if="facultyMember" class="container">
        <h4 v-text="`${facultyMember.first_name} ${facultyMember.last_name}`"/>
        
        <img :src="facultyMember.photo"/>
        
        <p v-text="facultyMember.profile"/>
    </div>

    <p v-else>Sorry, no faculty member at this id: {{ route.params.newFacultyId }}</p>
    

</template>

<style scoped>
div.container {
    border: 1px solid red;

    img {
        float: left;
        margin: 0 10px 10px 0;
    }
}
</style>