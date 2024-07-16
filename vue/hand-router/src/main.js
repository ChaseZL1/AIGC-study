import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/index.js'

const app = createApp(App)
// use 方法做了什么？
// vue 只负责 组件思想，mvvm ? 响应式 等核心,
// 其他的交给生态系统 一起开源 vue-router 是 vue 生态之中的路由模块
// vue 和它生态对接的 就是use方法
app.use(router)
.mount('#app')
