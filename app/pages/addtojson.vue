<template>
  <div class="p-2">
    <input  autofocus  class="form-control  mb-2 mt-2" placeholder="اسم" v-model="inputName" type="text" name="" id="">
    <input   v-for="(value,index) in arinput" v-if="isaddtoroute " class="form-control  mb-2 mt-2" :placeholder="value.placeholder" v-model="value.vModel" type="text" name="" id="">
    <label for="check">اضافه صفحه جدید</label>
    <input id="check"  class="m-2" type="checkbox" v-model="isaddtoroute">
<!-- کد شاخه: {{ shakhelength+1 }} -->
    <div class="text-center">
        <button class="btn btn-success w-50" @click="addtojson">تایید</button>
    </div>
  </div>

</template>
<script setup>
const inputName=ref(null)
const {getshakhe,setshakhe,clearshakhe,shakhelength,changeshakhe}=useshake()
const isaddtoroute=ref(true)

const arinput=ref([

   {
    vModel:'',
    placeholder:'لینک',
    isaddtoroute:isaddtoroute.value

  },
   {
    vModel:'',
    placeholder:'توضیحات',
    isaddtoroute:isaddtoroute.value


  }
])
let router=useRoute()
let title=router.query.title
function addtojson(){
    if(!inputName.value) {
        alert('خالی نباشد')
        return
    }
    let f= getshakhe.value?.find((x,index)=> index==title)
    if(isaddtoroute.value){
    f.ar.push({value:inputName.value,code:shakhelength.value})
    changeshakhe(title,f)

    setshakhe({title:inputName.value,ar:[],link:arinput.value[0].vModel,tozihat:arinput.value[1].vModel})
    
    }else{
      // let f= getshakhe.value?.find((x,index)=> index==title)
    console.log(f);
    
      f.ar.push({value:inputName.value})
      changeshakhe(title,f)
    console.log(f);
    
    }
   navigateTo('/sha1/'+title)
}
</script>