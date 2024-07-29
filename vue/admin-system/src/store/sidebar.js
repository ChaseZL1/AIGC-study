//sidebar 模块的共享状态
import { defineStore } from 'pinia'
// 一个文件就是一个状态模块


export const useSidebarStore = defineStore('sidebar',{
    //类似计算属性的写法
    state:()=>{
        return {
            collapse:false
        }
    },
    actions:{
        // 状态的改变
        handleCollaspe(){
            this.collapse = !this.collapse
        }
    }
}) 


