<script setup>
import InnerLayout from '../layouts/InnerLayout.vue';
import TwoColumnLayout from '../layouts/TwoColumnLayout.vue';
import FacultyHeads from '@/views/faculty-and-staff/FacultyHeads.vue';
import FacultyNav from './FacultyNav.vue';


</script>

<template>
    <InnerLayout>
        <TwoColumnLayout>
            <template #left-top>
                <FacultyNav/>
            </template>

            <template #left-bottom>
                <FacultyHeads></FacultyHeads>
            </template>

            <template #right-side>
                all other content for staff
                <RouterView/>
            </template>
        </TwoColumnLayout>

    </InnerLayout>
</template>

<style scoped>

</style>