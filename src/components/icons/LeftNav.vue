<script setup>
import { useRouter } from 'vue-router';

const myRouter = useRouter()
</script>

<template>
    <nav class="left-nav">
        <router-link :to=" { name: 'about' } ">About Us</router-link>
        <a href="faculty-staff.html">Faculty &amp; Staff</a>
        <a href="#">Undergradute Students</a>
        <a href="#">Graduate Students</a>
        <a href="courses-syllabi.html">Courses &amp; Syllabi</a>
        <a href="news-announcements.html">News &amp; Announcements</a>
        <a href="#">Friends &amp; Alumni</a>
        <router-link :to=" { name: 'contact-us' } ">Contact Us</router-link>

        <router-link v-for="(route, index) in myRouter.options.routes" 
            v-text="route.meta.PrettyName"
            :to="{ name: route.name }"/>
    </nav>
</template>

<style scoped>
nav.left-nav {
    margin: 20px 20px 0;

    a {
        display: block;
        text-transform: uppercase;
        font-size: 11px;
        color: black;
        border-bottom: 2px solid var(--engDeptGreen);
        text-decoration: none;
        padding: 10px 0 10px 10px;

        &:hover {
            background-color: var(--engDeptGreen);
            color: #fff;
            text-decoration: underline;
        }

        &.active {
            font-weight: 800;
        }
    }
}
</style>