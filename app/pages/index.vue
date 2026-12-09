<template>
    <div>
    <img src="/rolet.webp" class="w-100" alt="">

    </div>
    <div class="container text-center mt-5">
        
        <div class="row">
            <div class="col">
         <select name="" @change="console.log(tedad)" v-model="tedad" id="">
        <option value="4">4</option>
        <option value="6">6</option>
        <option value="8">8</option>
        <option value="10">10</option>

        
    </select>
            </div>
   
        </div>
    <button type="submit" @click="gotoform" class="mt-4 btn btn-success w-50">تایید</button>
   
       
 </div>
    
</template> 
<script setup>




    const tedad=ref(null)
let gotoform=function(){
    if(tedad.value){
        sessionStorage.setItem('tedad',tedad.value)
    navigateTo('/form')
    }
}
// let data=await $fetch('/api/y',{
//     method:'POST'
// })
//     console.log(data);
    onMounted(()=>{
        console.log(JSON.parse(localStorage.getItem('json1')));
        
    })
</script>
