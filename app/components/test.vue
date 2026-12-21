<template>
    <h1 :class="isborder ? 'bg-danger' :''">test</h1>
    <slot name="sub"></slot>
    <p class="text-danger">{{ titel }}</p>
</template>
<script setup>
defineProps({
    titel:{
        required:true,
        default:'ad'
    },
    isborder:{
        default:false,
        type: Boolean
    }
})
</script>