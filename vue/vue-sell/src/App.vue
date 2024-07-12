<template>
  <div>
    <Header :seller-data="sellerInfo"  />
  </div>
</template>

<script setup>
import Header from '@/components/header/index.vue'
import { getSeller } from '@/api'
import { ref } from 'vue';

const sellerInfo = ref({})

getSeller().then(res=>{
  console.log(res);
  const data = res
  sellerInfo.value = data;
})



</script>

<style lang="css" scoped>

</style>