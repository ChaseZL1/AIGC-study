# vue-router 手写

- router 初始化以及配置
- 路由守卫
    router.beforeEach
- 路由懒加载
    {
        path:'/about',
        component:()=>import('/./views/About.vue')
    }
    更快得看到首页
- router-link router-view
- vue 组件
    - 自定义组件
    - transition 内置组件
    - 全局组件 在任何地方都可以直接访问 
        app.component('router-link',RouterLink)
        - 如果组件没有引入，DOM会把他当成一般标签来解析
        - app.component
        - app.use(router)
- router-link 是怎么工作的？
    - 来自于vue-router
    - vue.component()全局组件的理解 
    - vue.use() vue向插件生态注入
    - router 插件 准备好 install方法
- <slot /> 
    - 插槽 将组件的内部交给外部去自定义
    - 提升了组件的可复用性

- http://localhost:5173/posts#/about
    - 协议部分 http://
    - 域名 localhost
    - 端口 5173
    - hash #/about
    - path路径  /posts
    - 动态路由params :id
    - query ?a=1&b=2
- 高级的响应式
    - ref/reactive
    - 在模板，在组件，在任何地方 都会更新
    - 

- .use
- install 安装到vue中
- export const createRouter = (options) => {
    return  new Router(options)
}
单例的职责 
- 看到install里面
    app.provide 向整个应用提供
    因为ROUTER_KEY是一个常量，所以要全部大写
- inject 
- useRouter
    use 开头的是 hooks 函数式编程
- 在 RouterView 中 调用
    const router = useRouter();
- <component :is="component"/>
    动态组件 前面的是组件，后面的内容
    ref 是负责自有状态
    props 是负责外界传过来的
    component 是可以计算的
        router-view的动态组件展示 依赖于url的变化 
        响应式 router.current 设置为ref
        这里是router-view的核心




- 先初始化vue
    先是 引入 router的包
    然后在src里面建一个router的文件夹，index.js 里面配置路由
    const routes=[...]
    export default router

- 在main.js里面import router from './router/index'然后createApp(App)
.use(router)

- 在App.vue中router-link
和放 router-view



<slot /> 插槽 显示 <> xxx <> 当中xxx中的内容

:href 动态绑定URL

<component :is="">

inject(ROUTER_KEY)


