<template>
  <Header></Header>
  <div class="p-6 bg-gray-100 min-h-screen">
    <h1 class="text-2xl font-bold mb-4 text-black">sateis</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div
          v-for="item in data"
          :key="item.id"
          class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
      >
        <h2 class="font-semibold text-lg mb-2">{{ item.allLeads }}</h2>
        <p class="text-gray-700 mb-1">Course: {{ item.activeStudents }}</p>
        <p class="text-gray-700 mb-1">Mentor: {{ item.inActive }}</p>
        <p class="text-gray-700 mb-1">Mentor: {{ item.graduatedStudents }}</p>
        <p class="text-gray-700 mb-1">Mentor: {{ item.temporaryStudents }}</p>
        <p class="text-gray-700 mb-1">Mentor: {{ item.groups }}</p>

      </div>
    </div>
  </div>
  <Paginator @page="pages" :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
  <Footer></Footer>
</template>
<script setup>
import axious from "../api/user.js";
import {ref} from "vue";
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";
import Paginator from "primevue/paginator";
const data =ref([])

const limit = ref(5)
const offset = ref(0)
const page =ref(0)
async function getPaynet (){
  const res = await axious.get(`Dashboard/statistics?limit=${limit.value} & offset=${offset.value}`);
  data.value = res.data;
  page.value = res.data.pages;
}
function pages(e){
  offset.value = e.first;
  limit.value = e.rows;
  getPaynet();
}
getPaynet ()
</script>