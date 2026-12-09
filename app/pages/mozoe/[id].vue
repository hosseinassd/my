<template>
    <div class="container">
   <div class="row">
    <div class="col">
     <h1>لیست {{ f.name }}</h1>

    </div>
   </div>

    
    <div v-for="(value,index) in f.ar" class="p-3 border w-50 rounded m-3" >
        <!-- <p>{{ value.name }}</p> -->
         <div style="display: flex;justify-content: space-between;">
            <p>
                <span>
                    اسم:
                </span>
                <span>
        {{ value }}

                </span>
            </p>

            <button class="btn btn-danger" @click="fun(index)">حذف</button>
         </div>
        <!-- <NuxtLink to="/">https</NuxtLink> -->
        <!-- <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Reprehenderit sint veniam deleniti rem aliquid, recusandae laudantium optio unde cum laborum ullam amet quo voluptas, temporibus perspiciatis tempore iste adipisci maxime.
        </p> -->
    </div>
    
    <button class="btn btn-success" @click="add">اضافه</button>
</div>
</template>
<script setup>
    function add(){
        sessionStorage.setItem('mozoe',f.value.name)
        navigateTo('/admin')
    }
    let url=useRoute().params.id
    const ar1=ref(null)
    const ar2=ref(null)
    let info=[
        {
            name:'اجتماعی',
            code:1,
            ar:null
        },
        {
            name:'فرهنگی',
            code:2,
            ar:null
        }
    ]
    const f=ref(info.find(x=> x.name==url))

    let mozoe=null
    if(f.value.name=='فرهنگی'){
        mozoe='culture'
    }else{
        mozoe='social'
    }

    onMounted(()=>{
        f.value.ar= JSON.parse(localStorage.getItem(mozoe))
  


    
    })
    let fun= function(i){
        console.log(f.value.ar);
        console.log(i);
        f.value.ar.splice(i,1)
        localStorage.setItem(mozoe,JSON.stringify(f.value.ar))
    }
</script>