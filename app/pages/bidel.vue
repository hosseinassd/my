<template>
    <div class="container text-center p-3">
        <h1>به بیدل خوش اومدی</h1>
        <div class="">
            <input v-model="vals[index]" type="text" :placeholder="'اسم فرد '+value" class="form-control  mt-3 p-3" v-for="(value,index) in ar">
            <button @click="fun" class="mt-3 btn btn-success w-50">بر تا بریم</button>
        </div>
    </div>
</template>
<script setup>
    let ar=['اول','دوم','سوم','چهارم']
    const vals=ref(['','','',''])
    let fun=function(){
        if(vals.value.some(x=> x=='')){
            alert('اسامی را وارد کن')
        }else{
            sessionStorage.setItem('names',JSON.stringify(vals.value))
            navigateTo('/emtiazat')
        }
    }
</script>