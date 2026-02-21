<script setup>
import axious from "../api/user.js";
import {ref} from "vue";
const data = ref([]);
async function getData(){
  const res = await axious.get('Courses');
  data.value = res.data;

}
getData()
</script>

<template>
<pre>{{data}}</pre>
</template>

<style scoped>

</style>