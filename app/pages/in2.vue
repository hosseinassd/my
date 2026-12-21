<template>
    
    <div>
        <input v-model="name" type="text" placeholder="name" name="" id="">
        <input  v-model="tel"  type="number" name="" placeholder="0913" id="">
        <button @click="add">save</button>
   </div>
   <div>
    <table class="table">
        <tr>
            <th>nme</th>
            <th>phone</th>
        </tr>
        <tr v-for="value in users">
            <td>{{ value.name }}</td>
            <td>{{ value.tel }}</td>
        </tr>
        <tr>
            <td >{{ users.length }} :تعداد</td>
            
        </tr>
    </table>
   </div>
   <test isborder >
    <template #sub>
        <p>jnkds</p>
    </template>
    <!-- <span>ed</span> -->
   </test>
</template>
<script setup>
console.log(l);

// const m=ref('hj')
// // console.log('llllll');
// function ab(){
//     m.value='c'
//     console.log('clicked');
    
// }
// let aj=document.getElementById('a')
const name=ref('')
const tel=ref('')
const users=ref([])
const value=ref('')
function add(){
    users.value.push({name:name.value,tel:tel.value})
    name.value=''
    tel.value=''
}
</script>