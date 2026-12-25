<template>
  <div class="p-2">
   <form action="" @submit.prevent>
     <!-- <input enterkeyhint="next" @keydown.left="focusNext(inputsElements[0])" ref="maininput"  class="form-control  mb-2 mt-2" placeholder="اسم" v-model="inputName" type="text" name="" id=""> -->
     <!-- <input  ref="\"  type="text" name="" id=""> -->
   
     <input enterkeyhint="next" :ref="el=> inputsElements[index]=el" @keydown.enter="focusNext(index)" v-for="(value,index) in arinput"  class="form-control  mb-2 mt-2" :placeholder="value.placeholder" v-model="value.vModel" type="text" name="" id="">
    <label for="check">اضافه صفحه جدید</label>
    <input id="check"  class="m-2" type="checkbox" v-model="isaddtoroute">
<!-- کد شاخه: {{ shakhelength+1 }} -->
    <div class="text-center">
        <button class="btn btn-success w-50" @click="addtojson">تایید</button>
    </div>
   </form>
  </div>

</template>
<script setup>
const input2=ref(null)
const inputName=ref(null)
const {getshakhe,setshakhe,clearshakhe,shakhelength,changeshakhe}=useshake()
const isaddtoroute=ref(true)
const maininput=ref(null)
function focusNext(index){
    inputsElements.value[index+1].focus()
}

const arinput=ref([
 {
    vModel:'',
    placeholder:'اسم',


  },
   {
    vModel:'',
    placeholder:'لینک',


  },
   {
    vModel:'',
    placeholder:'توضیحات',


  }
])
const inputsElements=ref([])
watch(isaddtoroute,(v)=>{
  
  if(!v){
    inputsElements.value.forEach((x,index)=>{
      if(index!=0){
        x.style.display='none'
      }
    })
  }
  if(v){
  inputsElements.value.forEach((x,index)=>{
    if(index!=0){
        x.style.display='block'
    }
  })
}
})
let router=useRoute()
let title=router.query.title
onMounted(()=>{
    inputsElements.value[0]?.focus()
})
function addtojson(){
    if(!arinput.value[0].vModel) {
        alert('خالی نباشد')
        return
    }
    let f= getshakhe.value?.find((x,index)=> index==title)
    if(isaddtoroute.value){
    f.ar.push({value:arinput.value[0].vModel,code:shakhelength.value})
    changeshakhe(title,f)

    setshakhe({title:arinput.value[0].vModel,ar:[],link:arinput.value[1].vModel,tozihat:arinput.value[2].vModel})
    
    }else{
      // let f= getshakhe.value?.find((x,index)=> index==title)
    console.log(f);
    
      f.ar.push({value:arinput.value[0].vModel})
      changeshakhe(title,f)
    console.log(f);
    
    }
   navigateTo('/sha1/'+title)
}
</script>