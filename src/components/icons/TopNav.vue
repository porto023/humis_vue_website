<script>

</script>

<template>
    <nav>
            <a href="#">Campus Directory</a>
            <a href="#">Department Calendar</a>
            <!-- <a href="contact-us.html">Contact Us</a> -->

            <router-link :to=" { name: 'contact-us' }">
                Contact Us
            </router-link>

            <a href="#">
                <img src="@/assets/files/u_small.gif" alt="U of U logo"/>
            </a>
        </nav>
</template>

<style scoped>
@import "@/assets/TopAndBottomNavs.css";
</style>