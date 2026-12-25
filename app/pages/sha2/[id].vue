<script setup>
const {getshakhe,setshakhe,clearshakhe,changeshakhe}=useshake()
let url=useRoute().params.id
let f=getshakhe.value?.find((x,index)=> index==url)
</script>
<template>
    {{ f }}
</template>