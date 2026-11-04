<style>

td{
   border: 1px solid rgb(158, 158, 158);
   text-align: center;
   padding: 5px;
}
</style>

<template>
   
    <!-- <div class="container">
            <button class="btn btn-primary" v-if="dis1" @click="fun">
انتخاب نفر اول
    </button>
    <button  class="btn btn-primary" v-if="dis2" @click="fun2">
انتخاب یار برای نفر اول

    </button>
    <div class="mt-5" v-if="f1">
        <span>نفر اول:   </span>
        <span>{{ f1 }}</span>
    </div>
    <div class="mt-2" v-if="f2">
        <span> یار نفر اول:   </span>
        <span>{{ f2 }}</span>
    </div>
    </div> -->
   <div class="container mt-4">
     <table class="table ">
        <!-- <tr>
            <th>نفر اول</th>
            <th>نفر اول یارش</th>

        </tr> -->
        <tr v-for="(value,index) in teams">
            <td>تیم{{ index+1 }}</td>
            <td>{{value[0]}}</td>
            <td>{{value[1]}}</td>

            <!-- <td>{{index}}</td> -->

            <!-- {{ value }} -->
        </tr>
        <!-- <tr>
            <td>تیم2</td>

            <td>{{f3}}</td>
            <td>{{f4}}</td>

        </tr> -->
    </table>
   </div>
    <!-- <Button >again</Button> -->
</template>

<script setup>
    const ar=ref([])

    onMounted(()=>{
        ar.value=JSON.parse(sessionStorage.getItem('info'))
        teams.value=new Array(ar.value.length/2)
     
        ar.value.forEach((x,index,y)=>{
            console.log(index);
            
            // if(index==0){
            //     teams.value[2]='d'
            // }else{
                let n=Math.floor(Math.random()*ar.value.length)
                teams.value[index]=[y[n]]
               
                y.splice(n,1)
                let m=Math.floor(Math.random()*ar.value.length)
                teams.value[index].push(y[m])
                y.splice(m,1)

            // }
            // t1.value[0]=y[n]
            // t1.value[1]=y[m]
            // y.splice(m,1)

        })
        if(teams.value.length==3){

            teams.value[2]=ar.value
        }
        if(teams.value.length==4){

            teams.value[3]=ar.value
        }
          if(teams.value.length==5){

            teams.value[4]=ar.value
        }
    //     f1.value=ar.value[x]
    //   let y=Math.floor(Math.random()*ar.value.length)
    //   t1.value[1]=ar.value[y]
    //   ar.value.splice(y,1)

    //      f2.value=ar.value[y]
    //      ar.value.splice(y,1)
    //      f3.value=ar.value[0]
    //      f4.value=ar.value[1]
    // console.log(teams.value);
    
    })
    // console.log(ar.value);
    
    const dis1=ref(true)
    const dis2=ref(false)
    const teams=ref([])


    const f1=ref('')
    const f2=ref('')
    const f3=ref('')
    const f4=ref('')

       
    function fun(){
        let x=Math.floor(Math.random()*ar.value.length)
        f1.value=ar.value[x]
        // console.log(f1.value);
        
        ar.value.splice(x,1)
       dis1.value=false
       dis2.value=true
        
    }
    let fun2=function(){
         let y=Math.floor(Math.random()*ar.value.length)
         f2.value=ar.value[y]
        // console.log(f2.value);
       dis2.value=false

    }
</script>