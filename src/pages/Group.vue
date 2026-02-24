<template>
  <div class="p-6 bg-gray-100 min-h-screen">
    <h1 class="text-2xl font-bold mb-4 text-black">Groups</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div
          v-for="item in data.items"
          :key="item.id"
          class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
      >
        <h2 class="font-semibold text-lg mb-2">{{ item.name }}</h2>
        <p class="text-gray-700 mb-1">Course: {{ item.courseName }}</p>
        <p class="text-gray-700 mb-1">Mentor: {{ item.mentorName }}</p>
        <p class="text-gray-600 mb-1">
          Days: {{ item.lessonDays.join(", ") }}
        </p>
        <p class="text-gray-600 mb-1">Price: {{ item.price.toLocaleString() }} UZS</p>
        <p class="text-gray-600">Students: {{ item.studentsCount }}</p>
      </div>
    </div>
  </div>
  <Paginator @page="pages" :rows="10" :totalRecords="120" :rowsPerPageOptions="[10, 20, 30]"></Paginator>
  <Footer/>
</template>
<script setup>
import Paginator from 'primevue/paginator';
import axious from "../api/user.js";
import {ref} from "vue";
import Footer from "../components/Footer.vue";
const data =ref([])
const limit = ref(5)
const offset = ref(0)
const page = ref(0)
 async function getPaynet (){
  const res = await axious.get(`groups?limit=${limit.value}&offset=${offset.value}`);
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