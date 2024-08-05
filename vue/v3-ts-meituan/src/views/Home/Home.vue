<template>
    <div class="home">
        <div class="top-bg absolute h-36 -z-10 
        w-screen bg-blue-500 "></div>
        <van-search v-model="searchField" placeholder="请输入搜索关键字" show-action shape="round" background="transparent"
            size="2rem">
            <template #action>
                <div class="flex items-center text-white">
                    <van-icon name="add-o" size="2rem" />
                </div>
            </template>
        </van-search>
        <section class="bg-blue-500 flex items-center justify-between  px-4 py-2 text-white">
            <div v-for="item in navBarState" :key="item.title" >
                <div class="flex items-center space-x-2 flex-col">
                    <div class=" items-center text-white ">
                        <van-icon :name="item.icon" size="2rem" />
                    </div>
                    <div class="">{{ item.title }}</div>
                </div>
            </div>
        </section>
        <main class="flex flex-col space-y-4 ">
            <header class="w-[calc(100vw)] min-h-40 bg-white rounded-2xl 
            p-2 shadow-md self-center">
                <!-- <section class="topbar flex justify-around mb-3">
                    <div class="topbar-item flex flex-col items-center" v-for="item in topBarState" :key="item.title">
                        <div class="topbar-item__icon">
                            <van-icon :name="item.icon" size="2rem" />
                        </div>
                        <div class="topbar-item__text text-xs">{{ item.title }}</div>
                    </div>
                </section> -->
                <section class="topbar flex justify-around mb-3">
                    <!-- <div class="topbar-item flex flex-col items-center" v-for="item in topBarState" :key="item.title">
                        <div class="topbar-item__icon">
                            <van-icon :name="item.icon" size="2rem" />
                        </div>
                        <div class="topbar-item__text text-xs">{{ item.title }}</div>
                    </div> -->
                    <van-grid :column-num="5">
                        <van-grid-item  v-for="item in topBarState" :key="item.title" :icon="item.icon" :text="item.title"/>
                    </van-grid>
                </section>
                <van-button type="primary" block size="small" color="rgb(246,247,248)">
                    <div class="text-black flex">
                        <van-icon name="apps-o" size="1rem"></van-icon>
                        <span class="text-xs ml-2 font-bold">所有分类</span>
                    </div>
                </van-button>
            </header>
            <van-icon class-prefix="my-icon" name="icon-elemo" />
            <section>
                <h2 class="title">最近浏览</h2>
                <RecentlyViewCard :items="recentlyViewedState" />
            </section>
            <section>
                <h2 class="title">想去哪里玩？</h2>
                <!-- <div class="flex w-screen overflow-x-scroll space-x-2 px-4">
          <div class="region-item flex-[0_0_auto]" v-for="item in discountInfo" :key="item.region">
            <div class="item-wrapper w-32 h-20 rounded-lg overflow-hidden relative">
              <img :src="item.discounts[0].cover" alt="" />
              <div class="item-mask absolute w-full h-full bg-black opacity-20 bottom-0"></div>
              <div class="item-title absolute z-10 text-sm font-bold text-white bottom-1 left-1">{{ item.region }}</div>
            </div>
          </div>
        </div> -->
            </section>
            <section>
                <h2 class="title">探索更多</h2>
                <PromotionalList class="px-4" :items="promotionalList" :next="handleNextPage" />
            </section>
        </main>
    </div>
</template>

<script setup lang="ts">
// 数据
// pinia 数据管理 + 组件显示
import { toRefs, ref } from 'vue'
import { useHomeStore } from '@/store/homeStore'
import RecentlyViewCard from '@/components/RecentlyViewCard.vue'
import { useDiscountStore } from '@/store/discountStore'
const homeStore = useHomeStore()
const discountStore = useDiscountStore()

const searchField = ref('')

// toRefs一次性将响应式对象拿出来并解构,立马可以参与到响应式绑定
const {
    topBarState,
    navBarState,
    recentlyViewedState
} = toRefs(homeStore)


const {
    discountInfo
} = toRefs(discountStore)



</script>

<style lang="scss" scoped></style>