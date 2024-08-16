<template>
    <van-tabbar v-model="active" >
        <van-tabbar-item to="/home">首页</van-tabbar-item>
        <van-tabbar-item  to="/discount">图表</van-tabbar-item>
        <van-tabbar-item icon="add-o" to="/add"></van-tabbar-item>
        <van-tabbar-item to="/trip">未定</van-tabbar-item>
        <van-tabbar-item  to="/my" >我的</van-tabbar-item>
    </van-tabbar>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
const active = ref<number>(0)
</script>

<style lang="scss" scoped>
    :deep(.van-tabbar-item__icon){
        font-size:2rem
    }
</style>