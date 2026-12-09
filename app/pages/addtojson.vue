<template>
    <input type="text" class="form-control m-3 " v-model="inputVal">
    <button @click="addtojson">تایید</button>
{{ json1arget }}

</template>
<script setup>
import json1 from '~/utils/jsonarrey';

let router=useRoute()
const inputVal=ref(null)
console.log(router.query.title);
let title=router.query.title
const json1arget=ref(null)
if(import.meta.client){
      json1arget.value= JSON.parse(localStorage.getItem('json1'))
    console.log(json1arget.value);
}
function addtojson(){
   let f= json1arget.value.find(x=> x.title==title)
   console.log(f);
   if(f){
       f.ar.push(inputVal.value)
       let index= json1arget.value.findIndex(x=> x==f)
       console.log(index);
       json1arget.value[index]=f
   }else{
    json1arget.value.push({title:title,ar:[inputVal.value]})
   }
    localStorage.setItem('json1',JSON.stringify(json1arget.value))
    console.log(json1arget.value);

    navigateTo('/sha1/'+title)
}
</script>