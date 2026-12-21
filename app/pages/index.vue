
<template>
        <!-- {{ getshakhe }} -->
    <!-- <button @click="addtoshakheha">adkd</button> -->
  <div class="mt-3 mb-3">
      <div v-if="getshakhe">
        <div v-for="(value,index) in getshakhe" class="sarshakhe">

            <nuxt-link :to="'/sha1/'+index"  class="text-decoration-none sarshakhe">
    
              <div class="each">
                  <div  class="titleitem bg-success p-2   mb-2 mt-2 text-white  
                  " style="border-top-left-radius: 40px;border-bottom-left-radius: 40px;">
                <span>{{ value.title }}</span>
                <!-- <span>  {{ value.code }}کد  :  </span> -->
                </div>
               <div style="display: flex;" ref="slider">
                <div v-for="value2 in value.ar" class="bg-secondary m-2 p-1 rounded-2 text-light d-flex">
                    {{ value2.value }}
                   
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
// function addtoshakheha(){
//     console.log('true');
    
//     setshakhe({title:'شاخه 1',ar:[],code:1,link:'',tozihat:''})

// }
// clearshakhe()


const slider=ref(null)
  let i=0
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
        i=0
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