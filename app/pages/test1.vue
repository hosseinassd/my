<template>
    <select  v-model="chosed" name="" id="">
        <option v-for="value in days" :value="value">{{ value }}</option>
    </select>
    <table class="table">
        <tr>
            <td v-for="value in days" :style="{backgroundColor:value ==chosed ?'red':''}">{{ value }}</td>
        </tr>
    </table>
</template>
<script setup>
let days=['sat','sun','mon','tue','wed','the','fri']
const chosed= ref('')
let color='red'
</script>