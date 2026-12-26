<template>
    <div v-if="f">
       <div v-if="f.ar?.length">
        <div v-for="value in f.ar" class="bg-danger text-white text-center rounded-pill pa-2 ma-5">
            {{ value.value }}
        </div>
       </div>
       <div v-else>
        خالیه
       </div>
    <button style="width: 100px;height: 100px;" class="btn btn-success rounded-circle" @click="navigateTo('/addtoshatest?title='+url+'&to=ar')">اضافه به لیست+</button>

    </div>
    <div v-else>
        پیدا نشد
    </div>
</template>
<script setup>
let url=useRoute().params.id
const pagecode=ref(url)
const {getshakhetest,setshakhetest,clearshakhetest,shakhelengthtest,changeshakhetest}=useshaketest()
const f=ref(null)

f.value=getshakhetest.value?.find((x,index)=> index==Number(url))
 if(f.value) titlelayout.value=f.value.title
 else{
    titlelayout.value='پیدا نشد'
 }


</script>