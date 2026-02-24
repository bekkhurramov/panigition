<template>
<Header/>
  <template>
    <div class="p-6 bg-gray-100 min-h-screen">
      <h1 class="text-2xl font-bold mb-4">Users List</h1>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div
            v-for="item in data"
            :key="item.id"
            class="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 class="font-semibold text-lg mb-1">{{ item.firstName }} {{ item.lastName }}</h2>
          <p class="text-gray-700 mb-1">Phone: {{ item.phoneNumber }}</p>
          <p class="text-gray-600">Status: {{ item.status }}</p>
          <p class="text-gray-600">Comment: {{ item.comment || 'No comment' }}</p>
        </div>
      </div>
    </div>
  </template>

  <Footer/>
</template>
<script setup>
import {ref} from "vue";
import axious from "../api/user.js";
import Header from "../components/Header.vue";
import Footer from "../components/Footer.vue";

const data = ref([])
async function getData() {
  const res = await axious.get('Leads',);
  data.value = res.data;

}

  getData();

</script>