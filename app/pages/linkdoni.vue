
<template>
  
       
  <div class="mt-3 mb-3">
      <div v-if="getjson1">
        <nuxt-link :to="'/sha1/'+value.code" v-for="value in getjson1" class="each ">

          <div class="each">
              <div  class="titleitem bg-success p-3   h-50 mb-2 mt-2 text-white  
              " style="border-top-left-radius: 40px;border-bottom-left-radius: 40px;">
            <span>{{ value.title }}</span>
            <!-- <span>  {{ value.code }}کد  :  </span> -->
            </div>
           <div style="display: flex;transform: translateX(-90%);" ref="slider">
            <div v-for="value2 in value.ar" class="bg-secondary p-2 m-2 rounded-2 text-light">
               <span > {{ value2 }}</span>
               
            </div>
           </div>
          </div>
        </nuxt-link>
        <div class="text-center mt-5">
            <!-- <button @click="additem" class="btn btn-success">اضافه به لیست</button> -->
        </div>
    </div>
    <div v-else>
        اطلاعاتی وجود ندارد
    </div>
  </div>

</template>
<script setup>
const getjson1=ref(null)
const slider=ref(null)
  let i=0
  let max=100

  console.log(max.toFixed());
  
onMounted(()=>{
    console.log(slider.value);
    // document.getElementById('').style.transform
    // slider.value[0].style.transform=`translateX(-90%)`
  
//    const interval1= setInterval(() => {
//         slider.value.forEach(element => {
          
            
//         element.style.transform=`translateX(${1*i}%)`
//        if(i.toFixed()==max){
//         console.log('element.style.width');
//             // clearInterval(interval1)
//         // element.style.transform=`translateX(-90%)`
//         i=0
//        }
//        //element.style.transform>='translateX(31.6%)'
//     });
  
    
//     i+=0.05
//     // console.log(i);
//     }, 1);
})


titlelayout.value='لینکدونی'
if(import.meta.client){
    // localStorage.setItem('json1',JSON.stringify([]))
    // localStorage.setItem('uniccode',0)

    
   getjson1.value=JSON.parse( localStorage.getItem('json1'))
   console.log(getjson1.value);
   
}
function additem(){
    navigateTo('/add?to=root')
}

</script>
<style scoped>
.each{
    display: flex;
    /* margin: 20px; */
    flex-wrap: nowrap;
    color: #222;
    text-decoration: none;
    /* background-color: red; */
    align-items: center;
    /* overflow-x: hidden; */

}

.eachitems{
    display: flex;
    align-items: center;
}
.titleitem{
    /* background-color: red; */
    z-index: 10;
    
}
</style>