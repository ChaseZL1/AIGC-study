import {defineStore} from 'pinia'
//关键数据要限制类型
import {ref} from 'vue'
//让面试官问出 es6 module 问题 
import type { 
    HomeTopBarItem,
    RecentlyViewItem,
} from "../types/home"

export const useHomeStore = defineStore('home',() =>{
    // topBarState 响应式状态 topBarState topBarState.Value
    const topBarState = ref<HomeTopBarItem[]>([
        {
            "title":"饿了么",
            "icon":"icon-elemo"
        },
        {
            title: "市民中心",
            icon: "coupon-o",
          },
          {
            title: "余额宝",
            icon: "hotel-o",
          },
          {
            title: "淘票票",
            icon: "logistics",
          },
          {
            title: "转账",
            icon: "guide-o",
          },
          {
            title: "信用卡还款",
            icon: "guide-o",
          },
          {
            title: "手机充值",
            icon: "guide-o",
          },
          {
            title: "芝麻信用",
            icon: "guide-o",
          },
          {
            title: "蚂蚁保",
            icon: "guide-o",
          },
          {
            title: "蚂蚁森林",
            icon: "guide-o",
          }
    ])

    const navBarState = ref<HomeTopBarItem[]>([
        {
            title: "扫一扫",
            icon: "scan",
          },
          {
            title: "收付款",
            icon: "after-sale",
          },
          {
            title: "出行",
            icon: "guide-o",
          },
          {
            title: "卡包",
            icon: "balance-pay",
          }
    ])

    const recentlyViewedState = ref<RecentlyViewItem[]>([
        {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
          {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
          {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
          {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
          {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
          {
            title: "曼谷 & 芭达雅景点通票",
            cover:
              "https://t9.baidu.com/it/u=136997254,3217024525&fm=218&app=137&size=f242,150&n=0&f=JPEG&fmt=auto?s=C9D533C6CEB711B7C9882019030090DB&sec=1704646800&t=49e43e32fd84a992e4f52c25e883cca2",
            price: 173,
          },
    ])

    return {
        topBarState,
        navBarState,
        recentlyViewedState,
    }
})