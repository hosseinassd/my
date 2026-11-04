<template>
    <div style="height: 50px;background-color: aqua;display: flex;justify-content: center;align-items: center;">
        <!-- <NuxtLink style="margin-right: 20px;" to="/">home</NuxtLink>
    <NuxtLink to="/about">about</NuxtLink> -->
    <button @click="navigateTo('/admin')">ادمین</button>
        <h2>
    شانسی

        </h2>
    </div>
    
    <slot></slot>

    <!-- <div style="height: 500px;background-color: blue;">
    </div> -->
    
</template>
<script>
// const a='gggggggggg'

// document.getElementById('a').innerHTML=a
</script>