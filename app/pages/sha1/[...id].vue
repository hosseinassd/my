<template>
<!-- {{ f.ar }} -->
<!-- {{ f }} -->
    <div class="m-2">
        <div class="row "  v-if="f">
    <div class="d-flex mt-3 mb-3">
                        <h1 >
   کد صفحه: 
    </h1>
    <span class="m-2 h3">{{ url[0] }}</span>
    <input @change="changecodeinput" type="number" class="form-control" min="0" style="width: 20%;" v-model=pagecode ">
    
    </div>
            <div v-if="f.ar.length" >
                <div class="col-10  rounded m-5 text-center d-flex justify-content-evenly " v-for="(value,index) in f.ar">

                    <nuxt-link v-if="value.code" :to="'/sha1/'+value.code" class="text-decoration-none text-black w-100 d-flex justify-content-between align-items-center p-3 rounded-pill border">
                        <span>{{ value.value }}</span>
                        <!-- <button class="btn btn-danger" @click="deleteItem(index)">حذف</button> -->
                     
                       
                    </nuxt-link>
                    <div v-else class="text-decoration-none text-black w-100 d-flex justify-content-between align-items-center p-3 rounded-pill border">
                         <span>{{ value.value }}</span>
                        <button class="btn btn-danger" @click="deleteItem(index)">حذف</button>
                   
                    </div>
                </div>
            </div>
            <div v-else>
                <p class="text-danger">لیست خالی می باشد! </p>
            </div>
           
            <div v-if="f.link">
                <span>لینک: </span>
                <nuxt-link :to="f.link">{{ f.link }}</nuxt-link>
            </div>
             <div v-if="f.tozihat" class="mt-3">
                <h6>توضیحات: </h6>
                <p >{{ f.tozihat }}</p>
            </div>
            <div class="text-center mt-4">
                <button style="width: 100px;height: 100px;" class="btn btn-success rounded-circle" @click="navigateTo('/addtojson?title='+url[0]+'&to=ar')">اضافه به لیست+</button>
            </div>
            <div class="mt-5 " style="position: fixed;bottom: 2%;">
            <nuxt-link to="/" class="text-white p-2 m-2 bg-secondary text-decoration-none rounded-pill w-50">  صفحه اصلی</nuxt-link>

            </div>
        </div>
        <div v-else>

            <p >صفحه وجود ندارد</p>
        </div>
          
    </div>
</template>
<script setup>
let url=useRoute().params.id
const pagecode=ref(url[0])
const uniccode=ref(null)
const f=ref(null)
const {getshakhe,setshakhe,clearshakhe,changeshakhe}=useshake()
console.log();

f.value=getshakhe.value?.find((x,index)=> index==Number(url))
 if(f.value) titlelayout.value=f.value.title
 else{
    titlelayout.value='پیدا نشد'
 }
function changecodeinput(){
    navigateTo('/sha1/'+pagecode.value)
}

function deleteItem(index){    
    f.value.ar.splice(index,1)

  let changedindex= getshakhe.value.findIndex(x=> x==f.value)
   changeshakhe(changedindex,f.value)
    
        // localStorage.setItem('json1',JSON.stringify(getjson1.value))

    
}

function creatanewshakhe(val){
    console.log(val);
    
    // let findcodeitem=getjson1.value.find(x=> x.title==val)
    // console.log(findcodeitem.code);
    
    navigateTo(`/sha1/${val.code}`)
}

</script>