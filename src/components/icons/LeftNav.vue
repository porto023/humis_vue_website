<script setup>
import { useRouter } from 'vue-router';

const myRouter = useRouter()
</script>

<template>
    <nav class="left-nav">


        <router-link v-for="(route, index) in myRouter.options.routes.filter(route => route.meta.HideMe !== true)" 
            v-text="route.meta.PrettyName"
            :key="index"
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

        &.router-link-active {
            font-weight: bold;
            font-size: 12px;
        }
    }
}
</style>