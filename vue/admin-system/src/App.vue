<template>
  <div>
    <router-view />
  </div>
</template>

<script setup>
import { useSidebarStore } from './store/sidebar'
// use开头 hooks sidebar 状态就来到此处
const sidebarStore = useSidebarStore();
console.log(sidebarStore);

</script>

<style lang="css" scoped>

</style>