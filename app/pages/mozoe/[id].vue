<template>
    <div class="container">
    <h1>{{ f.name }}</h1>
    {{ f }}
    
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
        sessionStorage.setItem('mozoe',f.name)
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
    let f=info.find(x=> x.name==url)
    console.log(f);

    onMounted(()=>{
    ar1.value= JSON.parse(localStorage.getItem('social'))
    info[0].ar=ar1.value
    // console.log(ar.value);
    ar2.value= JSON.parse(localStorage.getItem('culture'))
    info[1].ar=ar2.value

    
    })
    let fun= function(i){
        console.log(i);
        ar1.value.splice(i,1)
        localStorage.setItem('n',JSON.stringify(ar1.value))
    }
</script>