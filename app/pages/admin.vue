<template>
    درست اپدیته
   <p>
     اضافه به:  {{ mozoe}}
   </p> 
    <div class="container ">
        <div class="row">
            <div class="col">
         <input class="form-control" type="text" v-model="val">

            </div>
        </div>
        <div class="row mt-2 text-center">
            <div >
                <button class="btn btn-success" @click="fun">تایید</button>

            </div>
        </div>
   <div>
    
   </div>
    </div>
</template>
<script setup>
const mozoe=ref(null)
const kind=ref(null)
    const val=ref('')
    const ar1=ref([])
    const ar2=ref([])


    // const ho=ref()\
    let entekhab=function(){
        console.log(kind.value);
        
    }
    function fun() {
        if(!mozoe.value || !val.value) return
        if(mozoe.value=='اجتماعی'){
            ar1.value.push(val.value)
            localStorage.setItem('social',JSON.stringify(ar1.value))

        }else if(mozoe.value=='فرهنگی'){
            ar2.value.push(val.value)

            localStorage.setItem('culture',JSON.stringify(ar2.value))

        }
        val.value=''
        // console.log(ar.value);

        
        navigateTo('/project')
    }
    onMounted(()=>{
        mozoe.value=sessionStorage.getItem('mozoe')
        let saved1=JSON.parse(localStorage.getItem('social'))
        // localStorage.clear()
        if(saved1)   ar1.value=saved1
         let saved2=JSON.parse(localStorage.getItem('culture'))
        // localStorage.clear()
        if(saved2)   ar2.value=saved2
        // ar.value.concat(ar2)
        // localStorage.setItem('ar',JSON.stringify(ar.value))

    // let ars=JSON.parse(localStorage.getItem('ar'))
    // ar.value.concat(ars) 
    // console.log(ar.value);
    // localStorage.clear()
        
    })
     
</script>