<template>
{{ Number(url)+1 }}
{{ getshakhe?.length }}
{{ f }}
<div>
    <div v-if="f?.ar">
        <div v-for="value in f?.ar"  class="bg-danger text-white text-center rounded-pill pa-2 ma-5">
            {{ value.value }}
        </div>
    </div>
</div>
    <div class="mt-2 pa-2">
        <div class="row "  v-if="f">
    <div class="d-flex mt-3 mb-3">
                        <h1 >
   کد صفحه: 
    </h1>
    <span class="m-2 h3">{{ url }}</span>
    <input @change="changecodeinput" type="number" class="form-control" min="0" style="width: 20%;" v-model=pagecode ">
    
    </div>
            <div v-if="f.ar?.length" >
                <div class="col-10  rounded m-5 text-center d-flex justify-content-evenly " v-for="(value,index) in f.ar">
                    <div v-if="value?.code" class="w-100 d-flex justify-content-between align-items-center p-3 rounded-pill border">
                        <nuxt-link  :to="'/sha1/'+value?.code" class="text-decoration-none text-black ">
                        <span>{{ value?.value }}</span>
                        <!-- <button class="btn btn-danger" @click="deleteItem(index)">حذف</button> -->
                        
                        
                    </nuxt-link>
                   
                    <button class="btn btn-danger" @click="deleteItem(index,value.code)">حذف</button>
                   
                    </div>
                    <div v-else class="text-decoration-none text-black w-100 d-flex justify-content-between align-items-center p-3 rounded-pill border">
                         <span>{{ value?.value }}</span>
                        <button class="btn btn-danger" @click="deleteItem(index,value.code)">حذف</button>
                        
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
                <button style="width: 100px;height: 100px;" class="btn btn-success rounded-circle" @click="navigateTo('/addtojson?title='+url+'&to=ar')">اضافه به لیست+</button>
            </div>
            <div class="mt-5 " style="">
            <nuxt-link to="/" class="text-white p-2 m-2 bg-secondary text-decoration-none rounded-pill w-50">  صفحه اصلی</nuxt-link>

            </div>
        <div class="text-center">
            <v-btn color="danger" @click="deletepage" class="mt-5  text-white">حذف صفحه</v-btn>
        </div>
        </div>
        <div v-else>

            <p >صفحه وجود ندارد</p>
        </div>
          
    </div>
    <v-dialog v-model="diolog1" >
        <v-card class="pa-2 " style="direction: rtl;">
           <v-card-title>
             دارای زیرشاخه است؟ مطمئنی؟
           </v-card-title>
           <v-card-text class="text-center">
            <v-btn @click="funsuredelete">بله</v-btn>
           </v-card-text>
        </v-card>
    </v-dialog>
    <v-snackbar v-model="snackbar" color="danger" timeout="4000" location=" top end ">
        {{ snackbarText }}
    </v-snackbar>
</template>
<script setup>
const snackbar=ref(false)
const snackbarText=ref(null)
let url=useRoute().params.id
const diolog1=ref(false)
const pagecode=ref(url)
const deletindex=ref(null)
const f=ref(null)
const {getshakhe,setshakhe,clearshakhe,changeshakhe}=useshake()

f.value=getshakhe.value?.find((x,index)=> index==Number(url))
 if(f.value) titlelayout.value=f.value.title
 else{
    titlelayout.value='پیدا نشد'
 }
function changecodeinput(){
    navigateTo('/sha1/'+pagecode.value)
}

function deleteItem(index,code){    
    if(code){
    deletindex.value=index
    diolog1.value=true

    }else{
             f.value.ar.splice(index,1)
        
          let changedindex= getshakhe.value.findIndex(x=> x==f.value)
           changeshakhe(changedindex,f.value)
            
         localStorage.setItem('json1',JSON.stringify(getjson1.value))

    }
    
}
function funsuredelete(){
    suredelete.value=true
    diolog1.value=false
    
            f.value.ar.splice(deletindex.value,1)
        
          let changedindex= getshakhe.value.findIndex(x=> x==f.value)
           changeshakhe(changedindex,f.value)
            
      

}
function deletepage(){

    if(Number(url)+1!=getshakhe.value.length){
        snackbar.value=true
        snackbarText.value='فقط مجاز به حذف صفحه آخر هستید'
    }else if(f.value.ar.length){
        snackbar.value=true
        snackbarText.value='ابتدا لیست صفحه را حذف'

    }
}
function creatanewshakhe(val){
    console.log(val);
    
    // let findcodeitem=getjson1.value.find(x=> x.title==val)
    // console.log(findcodeitem.code);
    
    navigateTo(`/sha1/${val.code}`)
}

</script>