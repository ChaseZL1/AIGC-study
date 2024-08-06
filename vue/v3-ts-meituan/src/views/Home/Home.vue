<template>
    <div class="home">
        <div class="top-bg absolute h-[57px] -z-10 
        w-screen border-b border-b-2 border-gray-900 "></div>
        <van-search v-model="searchField" placeholder="请输入搜索关键字" show-action shape="round" background="transparent"
            size="2rem">
            <template #action>
                <div class="flex items-center text-white">
                    <van-icon name="add-o" size="2rem" />
                </div>
            </template>
        </van-search>
        <div class="text-[55px] font-myfont">
            今日共计消费
        </div>
        <div class="text-[50px] font-myfont">
            XXX.XXX 
        </div>
        <van-grid direction="horizontal" :column-num="3" class="border-t border-t-2 border-black font-myfont text-[30px]  ">
            <van-grid-item text="总计" />
            <van-grid-item text="饮食" />
            <van-grid-item text="出行" />
            </van-grid>
        <van-swipe-cell>
        <van-card
            price="2.00"
            desc="描述信息"
            title="消费项目"
            class="goods-card border-t border-t-2 border-black "
        />
        <template #right>
            <van-button square text="删除" type="danger" class="delete-button" />
        </template>
        </van-swipe-cell>
        <van-swipe-cell>
        <van-card
            price="2.00"
            desc="描述信息"
            title="消费项目"
            class="goods-card border-t border-t-2 border-black "
        />
        <template #right>
            <van-button square text="删除" type="danger" class="delete-button" />
        </template>
        </van-swipe-cell>
    </div>
</template>

<script setup lang="ts">
// 数据
// pinia 数据管理 + 组件显示
import { toRefs, ref } from 'vue'


const searchField = ref('')

// toRefs一次性将响应式对象拿出来并解构,立马可以参与到响应式绑定





</script>

<style lang="scss" scoped></style>