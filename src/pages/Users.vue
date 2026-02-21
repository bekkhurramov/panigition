<template>
  <pre>{{data}}</pre>
</template>
<script setup>
import axious from "../api/user.js";
import {ref} from "vue";
const data =ref([])
async function getPaynet (){
  const res = await axious.get('Accounts/users');
  data.value = res.data;
}
getPaynet ()
</script>