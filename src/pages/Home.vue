<template>
<pre>{{userData}}</pre>
</template>
<script setup>
import {onMounted,ref} from "vue";
import axious from "../api/user.js";

const userData = ref([])
const loading = ref(false);
async function getData() {
  try {
    loading.value = true;
    const res=await axious.get('Leads' ,);
    userData.value = res.data;
  }catch(err){
    console.log(err);
  }
  finally{
    loading.value = false;
  }
}
onMounted(() => {
  getData();
})
</script>