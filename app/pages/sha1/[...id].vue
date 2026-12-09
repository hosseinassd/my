<template>
   
    <div class="container">
        <div class="row">
            <div v-if="f" class="col-10 bg-danger p-4 m-5 text-center" v-for="value in f.ar">
                
                <nuxt-link :to="'/sha1/'+value" style="color: white;text-decoration: none;">{{ value }}</nuxt-link>
            </div>
            
            <button @click="navigateTo('/addtojson?title='+url)">add</button>
        </div>
        
    </div>
</template>
<script setup>
import json1 from '~/utils/jsonarrey';
let url=useRoute().params.id
const f=ref(null)
    if(import.meta.client){
        // localStorage.setItem('json1',JSON.stringify([{title:'farhangi',ar:[]}]))

        let getjson1 =JSON.parse(localStorage.getItem('json1'))
         f.value=getjson1.find(x=> x.title==url)
         if(f.value) titlelayout.value=f.value.title
         
    }
</script>