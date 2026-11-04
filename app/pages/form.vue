<template>
    <div class="container text-center">
        <input type="text"  v-for="(value,index) in tedad" v-model="ar[index]" class="form-control mt-4 p-3" placeholder="نام اول">
    <button @click="fun" class="btn btn-success mt-4 w-50">تایید</button>

    </div>
    </template>
<script setup>
// const ar=ref([])
const tedad=ref(0)

const ar=ref([])
    onMounted(()=>{
        tedad.value= Number(sessionStorage.getItem('tedad'))
        ar.value =new Array(tedad.value)
        ar.value.fill('')
    })
    let fun=function(){
       if(ar.value.some((x)=>x=='')){
        alert('لطفا همه ی فیلد ها را درست پر کنید')
        
       }else{
         sessionStorage.setItem('info',JSON.stringify(ar.value))
        navigateTo('/random')
       }
    }
</script>