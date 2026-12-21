<template>


    

    <input type="text" class="form-control m-3 " v-model="inputVal">
    <div class="text-center">
        <button class="btn btn-success w-50" @click="addtojson">تایید</button>
    </div>
    <div>
        {{ getjson1 }}
    </div>
</template>
<script setup>
titlelayout.value='اضافه به لیست'

const getjson1=ref(null)
const inputVal=ref(null)
const uniccode=ref(null)
if(import.meta.client){
   getjson1.value=JSON.parse( localStorage.getItem('json1'))

   uniccode.value=localStorage.getItem('uniccode')
//    localStorage.setItem('json1',JSON.stringify([]))
}
function addtojson(){
     if(!inputVal.value) {
        alert('خالی نباشد')
        return
    }
    uniccode.value++
    localStorage.setItem('uniccode',uniccode.value)
    getjson1.value.push({title:inputVal.value,ar:[],code:uniccode.value})
    localStorage.setItem('json1',JSON.stringify(getjson1.value))
    navigateTo('/')
}
</script>