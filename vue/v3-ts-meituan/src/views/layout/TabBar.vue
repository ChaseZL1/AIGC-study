<template>
    <van-tabbar v-model="active">
        <van-tabbar-item icon="home-o" to="/home">首页</van-tabbar-item>
        <van-tabbar-item icon="gold-coin-o" to="/discount">理财</van-tabbar-item>
        <van-tabbar-item icon="video-o" to="/collection">视频</van-tabbar-item>
        <van-tabbar-item icon="comment-o" to="/trip">消息</van-tabbar-item>
        <van-tabbar-item icon="user-o" to="/account">我的</van-tabbar-item>
    </van-tabbar>
</template>

<script lang="ts" setup>
import {ref} from 'vue'
const active = ref<number>(0)
</script>

<style lang="scss" scoped>

</style>