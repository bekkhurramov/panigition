<template>
  <footer class="bg-gradient-to-r from-gray-100 to-gray-200
                 border-t border-gray-300
                 text-gray-600 text-sm
                 py-6 mt-16 shadow-inner">
    <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row
                justify-between items-center gap-3">
      <p class="text-center md:text-left">
        © 2026 <span class="font-semibold text-blue-600">MyApp</span>.
        All rights reserved.
      </p>
      <div class="flex gap-6 text-sm">
        <router-link class="hover:text-blue-600 " to="/coin"/>
        <router-link to="/group" >group</router-link>
        <router-link to="/login" >login</router-link>
        <router-link to="/staies">staties</router-link>
        <router-link to="/users">users</router-link>
      </div>
    </div>
  </footer>
</template>
<script setup lang="ts">
import Group from "../pages/Group.vue";
</script>