<template>
  <div>
    <h2>{{ state.msg }}</h2>
    <h2>{{ state.data.name }}</h2>
    

  </div>
  
</template>

<script>
import { reactive } from 'vue';
import { ref } from './reativity/ref';

export default {
  setup(){
    const state = reactive({
      msg:'Hello',
      data: {
        name:'胡总'
      }
    })
    
  console.log(state);
  
    
  return{
    state
  }
  }
  
}


</script>

<style lang="scss" scoped>

</style>