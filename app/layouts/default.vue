<template>
    <div class="border-bottom p-2 mb-3 text-center">
        <h1 v-if="titlelayout">
            {{ titlelayout }}
        </h1>
        
        <h1 v-else>
بدون عنوان
        </h1>
        
    </div>
    
    <slot></slot>

    <!-- <div style="height: 500px;background-color: blue;">
    </div> -->
    
</template>
<script>
// const a='gggggggggg'

// document.getElementById('a').innerHTML=a
</script>