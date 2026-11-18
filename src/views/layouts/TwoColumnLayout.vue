<script setup>

</script>

<template>
    <section class="two-column-layout">

        <section class="left-side">
            <div class="top">
                <slot name="left-top">
                    top of left

                </slot>
            </div>

            <div class="bottom">
                <slot name="left-bottom">
                    bottom of left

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
    border: 1px solid black;
    gap: 10px;
    min-height: 500px;

    section {
        border: 1px solid red;
        &.left-side {
            display: flex;
            width: 30%;
            border: 1px dashed green;
            flex-direction: column;
            justify-content: space-between;
        }
    
        &.right-side {
            width: 70%;
            border: 1px dashed blue;
        }
    }

}

</style>