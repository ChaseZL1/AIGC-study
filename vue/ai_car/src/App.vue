<template>
  <div>

  </div>
</template>

<script setup lang="ts">
import getCozeData from './api/chatCoze.ts'
import { onMounted  } from 'vue';

onMounted(async () => {
  const data = await getCozeData('15左右选什么车？')
  console.log(data)
})

</script>

<style lang="scss" scoped>

</style>