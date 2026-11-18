<script setup>

</script>

<template>
    <section class="faculty-nav">
        <h4>Faculty &amp; Staff</h4>

        <div class="links">
            <a href="#">New Faculty</a>
            <a href="#">Faculty Listing</a>
            <a href="#">Staff Listing</a>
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
        }
    }
}
</style>