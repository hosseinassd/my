
<template>
       <!-- <div> {{ getshakhetest }}</div> -->
    <div v-for="(value,index) in getshakhetest?.filter((x,index)=>index==0)" class=" mt-2   rounded-2 border-bottom pb-3">
        <nuxt-link style="white-space: nowrap;" class=" d-flex text-white text-decoration-none align-items-center" :to="'/shatest/'+index">
           <div class="text-black border w-50 p-3 rounded-pill"> {{ value.title }}</div>
           <div v-for="value2 in value.ar" class="bg-warning p-2 m-1 rounded-2">
            {{ value2.value }}
           </div>
        </nuxt-link>
    </div>
    <!-- <button @click="addtoshakheha">adkd</button> -->
  <div class="mt-3 mb-3">
      <div v-if="getshakhe">
        <div v-for="(value,index) in getshakhe" class="sarshakhe">

            <nuxt-link :to="'/sha1/'+index"  class="text-decoration-none sarshakhe">
    
              <div class="each" style="overflow: hidden;">
                  <div  class="titleitem bg-secondary p-2   mb-2 mt-2 text-white  
                  " style="border-top-left-radius: 40px;border-bottom-left-radius: 40px;">
                <span>{{ value.title }}</span>
                <!-- <span>  {{ value.code }}کد  :  </span> -->
                </div>
              <div >
                 <div style="display: flex;" ref="slider">
                <div v-for="value2 in value.ar"  class=" m-2 p-2 rounded-2  d-flex costume_yellow">
                    {{ value2.value }}
                   
                </div>
               </div>
              </div>
              </div>
            </nuxt-link>
        </div>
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
const {getshakhe,setshakhe,clearshakhe,shakhelength}=useshake()
const {getshakhetest,setshakhetest,clearshakhetest,shakhelengthtest}=useshaketest()
let ar=[
    123,5
]
console.log(getshakhetest.value?.find((x,index)=>index==0));
if(import.meta.client){
                console.log(JSON.parse(localStorage.getItem('shakhehatest')) || 'jk'
);
}
// function addtoshakheha(){
//     console.log('true');
    
//     setshakhe({title:'شاخه 1',ar:[],code:1,link:'',tozihat:''})

// }
// clearshakhe()


const slider=ref(null)
  let i=-99
  let max=100

  console.log(max.toFixed());
  
onMounted(()=>{
// console.log(shakhelength.value);
//     if(!shakhelength.value){
//      setshakhe({title:'شاخه 1',ar:[],code:1,link:'',tozihat:''})

// }
    // localStorage.clear()
    // document.getElementById('').style.transform
    // slider.value[0].style.transform=`translateX(-90%)`
  
   const interval1= setInterval(() => {
        slider.value.forEach(element => {
          
            
        element.style.transform=`translateX(${1*i}%)`
       if(i.toFixed()==max){
        console.log('element.style.width');
            // clearInterval(interval1)
        // element.style.transform=`translateX(-90%)`
        i=-99
       }
       //element.style.transform>='translateX(31.6%)'
    });
  
    
    i+=0.1
    // console.log(i);
    }, 10);
})

titlelayout.value=' صفحه اصلی '

function additem(){
    navigateTo('/add?to=root')
}

</script>
<style scoped>
.costume_yellow{
    background-color: rgb(255, 243, 77);
    color:#222;
}
.each{
    display: flex;
    /* margin: 20px; */
    flex-wrap: nowrap;
    color: #222;
    text-decoration: none;
    /* background-color: red; */
    align-items: center;
    /* overflow-x: hidden; */
    white-space: nowrap;
}
.sarshakhe{
    /* background-color: red; */
    margin: 2px 0px;
    
    /* max-height: 20px; */
}
.eachitems{
    display: flex;
    align-items: center;
}
.titleitem{
    /* background-color: red; */
    z-index: 10;
    /* max-height: 20px; */

    
}
</style>