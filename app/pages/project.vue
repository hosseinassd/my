<style>
.link{
    z-index: 10;
    background-color: blue;
    text-decoration: none;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #fff;
    margin: 10px 0px;
    width: 100px;
    border-top-left-radius: 20px;
    border-bottom-left-radius: 20px;
}
.n{
    /* width: 10px; */
    /* height: 10px; */
    background-color: red;
}
</style>

<template>
    <div dir="rtl">

        
       <div v-for="x in mozoat">
         <div style="display: flex;width: max-content;" >
            <button @click="fun(x)" class="link">{{ x.title }}</button>
            <!-- <nuxt-link to="mozoe/1" class="link">فرهنگی</nuxt-link> -->
            {{ x }}
            <div style="display: flex;flex-wrap: nowrap;" :style="{transform:'translateX('+i+'%)'}">
            <div v-for="value in x.ar" style="width: 150px;height: 50px;background-color: red;margin: 10px;display: flex;justify-content: center;align-items: center;">{{ value }}</div>

            </div>
            <!-- <span>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nesciunt quam iure at qui mollitia possimus, dignissimos sapiente dicta ipsum deleniti, consectetur ipsa maxime culpa molestias perferendis ad eum ducimus impedit!</span> -->
        </div>
       </div>
        <!-- <div  style="display: flex;width: max-content;" >
            <nuxt-link class="link" to="mozoe/2">ورزشی</nuxt-link>
            <div style="display: flex;flex-wrap: nowrap;" :style="{transform:'translateX('+i+'%)'}">
            <div v-for="value in ar" style="width: 150px;height: 50px;background-color: red;margin: 10px;display: flex;justify-content: center;align-items: center;">{{ value }}</div>
           
            </div>
           
        </div> -->
    </div>
{{ text }}
</template>
<script setup>
let mozoat=[
    {
        title:"اجتماعی",
        ar:[3,4]
    },{
    title:'فرهنگی',
    ar:[1,2]
}
]
function fun(x) {
    sessionStorage.setItem('ar',JSON.stringify(x.ar))
    navigateTo(`/mozoe/${x.title}`)
}
    let {data}= await useFetch('/api/y')
    console.log('data.value');
    
    // let ar=new Array(10)
    // ar.fill('a')
    // let x=ar.map((x,index)=> index+1)
    // ar=x
// console.log(ar);
    const ar1=ref([])
    const ar2=ref([])
    const ar=ref([])
    
    const i=ref(1)
    const text=ref('')
    let ptext=ref('')
    let newv=''
    onMounted(()=>{ 
        let saved1=JSON.parse(localStorage.getItem('social'))
        let saved2=JSON.parse(localStorage.getItem('culture'))
        
        if(saved1){
            console.log(saved1);
            
           mozoat[0].ar= mozoat[0].ar.concat(saved1)
           console.log(
            ar.value
           );
           
            // ar.value.concat(saved)
        }
        if(saved2){
           mozoat[1].ar= mozoat[1].ar.concat(saved2)

        }
        // if(text.value){
            // let newdiv= document.createElement('div')
            // newdiv.classList.add('n')
            // document.getElementById('a').appendChild(newdiv)
            // }
            
        // text.value=JSON.parse(localStorage.getItem('ar'))
        // console.log(text.value);
        
        // if(text.value){
        //     // ar.push(text.value)
        //     ar.concat(text.value)
        //     // localStorage.setItem('x',JSON.stringify(ar))
        //     // ptext.value=JSON.parse(localStorage.getItem('x'))
        //     // console.log(ptext.value);
            
        // }
       const interval= setInterval(() => {
            i.value+=0.1
            if(Math.floor(i.value)==80){
                clearInterval(interval)
            }
            // console.log(i.value)
        }, 15);
    })
</script>