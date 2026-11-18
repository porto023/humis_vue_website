<script setup>

</script>

<template>
    <section class="faculty-nav">
        <h4>Faculty &amp; Staff</h4>

        <div class="links">
            <RouterLink :to="{ name: 'new-faculty' }">New Faculty</RouterLink>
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
    }
}
</style>