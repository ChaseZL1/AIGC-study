<template>
    <div>
    {{ msg }}
    </div>
    <div v-text="msg2"></div>
    <div v-html="msg3"></div>
</template>

<script setup>
    const msg = 'Hello world'
    const msg2 = 'Hello vue'
    const msg3 = '<p>床前明月光</p><p>疑是地上霜</p>'  //富文本
</script>

<style lang="css" scoped>

</style>