<template>
    <h1 :class="isborder ? 'bg-danger' :''">test</h1>
    <slot name="sub"></slot>
    <p>{{ titel }}</p>
</template>
<script setup>
defineProps({
    titel:{
        required:true,
        
    },
    isborder:{
        default:false,
        type: Boolean
    }
})
</script>