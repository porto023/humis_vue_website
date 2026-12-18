<script setup>
import InnerLayout from '../layouts/InnerLayout.vue';
import TwoColumnLayout from '../layouts/TwoColumnLayout.vue';
import UndergraduateNav from './UndergraduateNav.vue';


</script>

<template>
    <InnerLayout>
        <h1 class="big-title">UNDERGRADUATE STUDENTS</h1>
        <TwoColumnLayout>
            <template #left-top>
                <UndergraduateNav/>
            </template>

            <template #right-side>
                <RouterView/>
            </template>
        </TwoColumnLayout>

    </InnerLayout>
</template>

<style scoped>
h1.big-title {
    border-bottom: 5px solid var(--redAccent);
}
</style>