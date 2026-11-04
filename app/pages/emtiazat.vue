<template>
    <div class="container">
        <table class="table text-center">
            <thead>
                <tr >
                    <th v-for="value in names">{{ value }}</th>
                </tr>
                
            </thead>
            <tbody>
                <tr >
                    <!-- <td v-for="(value,index) in names">
                        <input v-model="vals[index]" type="text" class="form-control">
                    </td> -->
                    <td v-for="(value,index) in names">
                        <input  v-model="p[index]" type="number" class="form-control">
                    </td>
     
                </tr>
            </tbody>
            <tfoot>
                <tr>
                    <td v-for="value in sums">{{value}}</td>
                </tr>
            </tfoot>
        </table>
        <button @click="fun">دور بعدی</button>
        <h1>{{p}}</h1>
        <h1>{{ar}}</h1>
        <h1>{{ar2}}</h1>
        <h1>{{ar3}}</h1>
        <h1>{{ar4}}</h1>


    </div>
</template>
<script setup>
// const vals=ref([[''],[''],[''],['']])
const p=ref([null,null,null,null])
const ar=ref([[],[],[],[]])
const sums=ref([null,null,null,null])
const names =ref(null)

onMounted(()=>{
    names.value=JSON.parse(sessionStorage.getItem('names'))
})
let fun=function(){
    console.log(p.value);
    
    if(p.value.some(x=>x==null)){        
        return
    }else{

        ar.value.forEach((x,index)=>{
            x.push(p.value[index])
        })
        sums.value=sums.value.map((x,index)=>{
            return x=ar.value[index].reduce((p,c)=>{
                return p+c
            },0)
        })
    }
 
    p.value=[null,null,null,null]
    // sums.value.forEach((x,index)=>{
    //    return x=ar.value[index].reduce((p,c)=>{
    //   return p+c
    //   },0)
    // })
    // s1.value=ar.value[0].reduce((p,c)=>{
    //     return p+c
    // },0)
    // let sum=p.value.reduce((p,c)=>{
    //   return  p+c
    // },0)
    // console.log(sum);
    // if(sum!=30){
    //     alert('s')
    // }
 

}
</script>