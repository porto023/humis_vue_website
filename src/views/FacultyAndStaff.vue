<script setup>
import InnerLayout from './layouts/InnerLayout.vue';
import TwoColumnLayout from './layouts/TwoColumnLayout.vue';
import FacultyHeads from '@/components/icons/FacultyHeads.vue';


</script>

<template>
    <InnerLayout>
        <p>Faculty page</p>
        <TwoColumnLayout>
            <template #left-top>
                Faculty and staff content for top left column
            </template>

            <template #left-bottom>
                List of dept heads
                <FacultyHeads></FacultyHeads>
            </template>

            <template #right-side>
                all other content for staff
            </template>
        </TwoColumnLayout>

    </InnerLayout>
</template>

<style scoped>

</style>