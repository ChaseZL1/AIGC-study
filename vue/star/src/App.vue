<template>
  <div>

    <Rate :value="score" theme="red" @update-rate="update" />
 
  </div>
</template>

<script setup>
  import {ref} from 'vue'
  import Rate from './components/Rate1.vue'

  let score = ref(3)
  function update(num){
    score.value = num
  }
</script>

<style lang="css" scoped>

</style>