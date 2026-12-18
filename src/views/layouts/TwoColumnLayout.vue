<script setup>

</script>

<template>
    <section class="two-column-layout">

        <section class="left-side">
            <div class="top">
                <slot name="left-top">
                </slot>
            </div>

            <div class="bottom">
                <slot name="left-bottom">
                </slot>
            </div>
        </section>

        <section class="right-side">
            <slot name="right-side">
                right

            </slot>
        </section>
    </section>

</template>

<style scoped>
section.two-column-layout {
    display: flex;
    gap: 10px;
    min-height: 500px;

    section {
        &.left-side {
            display: flex;
            width: 30%;
            flex-direction: column;
            justify-content: space-between;
        }
    
        &.right-side {
            width: 70%;
            border-left: 1px dashed black;
            padding-left: 20px;
        }
    }

}

</style>