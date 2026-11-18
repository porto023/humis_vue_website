<script setup>
const props = defineProps({
    TheirInfo: {
        type: Object,
        required: true,
    }
})
</script>

<template>
    <p class="faculty-contact-card">
        <span class="name">{{ props.TheirInfo.fName }}
        {{ props.TheirInfo.lName }}</span>
        <span class="title">{{ props.TheirInfo.title }}</span>
        <span class="address">{{ props.TheirInfo.address }}</span>
        <a :href="'tel: ' + props.TheirInfo.phone" v-text="props.TheirInfo.phone"></a>
        <a :href="'mailto: ' + props.TheirInfo.email" v-text="props.TheirInfo.email"></a>
    </p>
</template>

<style scoped>
p.faculty-contact-card {
    font-size: 0.75rem;
    span {
        display: block;

        &.name {
            font-weight: bold;
        }
    }

    a {
        display: block;
        color: black;
        text-decoration: none;
    
        &:hover {
            text-decoration: underline;
        }
    }
}
</style>