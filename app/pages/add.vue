<template>
    <input type="text" class="form-control m-3 " v-model="inputVal" autofocus>
    <div class="text-center">
        <button class="btn btn-success w-50" @click="addtojson">تایید</button>
    </div>

</template>
<script setup>

titlelayout.value='اضافه به لیست'


const addtojson=ref(null)
const uniccode=ref(null)
let router=useRoute()
const inputVal=ref(null)
console.log(router.query.title);
let title=router.query.to
const json1arget=ref(null)
if(import.meta.client){
      json1arget.value= JSON.parse(localStorage.getItem('json1'))
      uniccode.value=localStorage.getItem('uniccode')
    
      console.log(json1arget.value);
}
if(title=='ar'){
    console.log('working...');
    
    addtojson.value=function(){
        
        if(!inputVal.value) {
            alert('خالی نباشد')
            return
        }
    
       let f= json1arget.value.find(x=> x.code==router.query.title)
       console.log(f);
       if(f){
           f.ar.push(inputVal.value)
           let index= json1arget.value.findIndex(x=> x==f)
    
           console.log(index);
           json1arget.value[index]=f
       }
        uniccode.value++
        localStorage.setItem('uniccode',uniccode.value)
        json1arget.value.push({title:inputVal.value,ar:[],code:uniccode.value})
        localStorage.setItem('json1',JSON.stringify(json1arget.value))
        console.log(json1arget.value);
    
        navigateTo('/sha1/'+router.query.title)
    }
    }
    

else if(title='root'){
    uniccode.value++
    
    addtojson.value=()=>{
         console.log('teure');
        
        localStorage.setItem('uniccode',uniccode.value)
        json1arget.value.push({title:inputVal.value,ar:[{value:null,to:null}],code:uniccode.value})
        localStorage.setItem('json1',JSON.stringify(json1arget.value))
        navigateTo('/sha1/'+uniccode.value)
    }
    
}
</script>