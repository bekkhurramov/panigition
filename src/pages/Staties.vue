<template>
  <pre>{{data}}</pre>
</template>
<script setup>
import axious from "../api/user.js";
import {ref} from "vue";
const data =ref([])
async function getPaynet (){
  const res = await axious.get('Dashboard/statistics');
  data.value = res.data;
}
getPaynet ()
</script>