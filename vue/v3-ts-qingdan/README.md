# 大厂项目技能点分析
- 全家桶
- 不要搞后端 时间急的话不搞 先使用假数据
- 用TS Typescript js超集
    - 在路由配置文件添加 RouterRecordRaw 类型约束  
    - pinia 里面 所有的响应式数据都要添加类型约束 ref<XXX[]> <>里面是泛型
    - types 目录是类型定义的专属目录，按模块声明类型
        export type typeName = { type 不属于 js , 是 ts 的 }
    - .vue文件中加入 lang="ts" 的支持
    - interface 接口 也可以用于 类型定义
        - login 页面 使用interface 声明了LoginInfo 接口 包含 username,password 俩个字段
        - 组件约束 props 时候 
            interface Props {
                ....;
            }
        - 函数的参数要给类型约束


- 工程化 vite
    - 快
    - 先编译再运行
        开发时写的是 ts ， 编译后成 js 运行
        和 scss 编译后成 css 一样
    - alias 配置
        @ -> src 
        path.resolve(__dirname,"./src") 这样写更加严谨
        在ts 项目里面 我们要手动安装 @types/node node的类型文件 

        npm i @types/node --save-dev 类型声明文件
            --save-dev 保存到开发阶段文件中
    - vant 自动加载
        借助vite 工程化 unplugin-vue-components 插件 @vant/auto-import-resolver 将vant 的加载放到vite 启动运行阶段
        这样项目启动得更快，因为首页不需要再加载vant
    - 按需加载组件库的组件
- 使用了 vant UI 组件库
    - 选择 vant 加速开发 ， 不用重复造轮子 
    - 组件库里看 组件的开发文档 
    - 通过使用组件 学习到很多组件的写法 比如 具名插槽
        - 组件的定制性
    - van-search keep-alive 
    - van-field vanf-form (model + rules)
    - 组件使用，项目正在使用的 UI 组件库 看看公司的开发文档 


** 这样vant加载得更快
    import Components from 'unplugin-vue-components/vite'
    import { VantResolver } from '@vant/auto-import-resolver'

    npm i @vant/auto-import-resolver --save-dev
    npm i unplugin-vue-components --save-dev 
    npm i vant

    plugins: [
    vue(),
    Components({
      resolvers:[VantResolver()],
    })         
    ],
**

van-tabbar 可以用来做导航栏

- hooks - useRouter 手写自定义一个hook 
- 高质量的组件 
- tailwindcss 做界面 css能力比较强 
    - 安装 tailwindcss 
    - 原子化的css 
    - 基本不用写css，很快 
    - bg-gradient-to-b from-orange-500 to-white 从上到下橙色向白色渐变 
    - 如果不用渐变，就要用图片(要发送http请求) 
    - w-[calc(100vw-2rem)] 
    - flex 
        flex-direction self-items flex: flex-basic flex-shrink flex-grow
    - 了解 @apply 的进阶功能
        tailwindcss 缺点是类名要写一大堆 
        @apply 可以把一堆的类名交给一个类 放在 css/common.css 复用


- html5 的能力点 
    - 语义化标签 
        main 
    - localStorage 
    - observer
- es6
    - es6 module 
        import from + export/export default 
        import * as R 引入所有的
        import R,{x,y} from ''
        import type R 
- css 
    - flex flex: 0 0 auto  col flex-end flex:1
    - gradient
    - tailwind AI 结合 语义化

- 组件化思想
    - 复用
    - 降低页面的复杂性 代码可维护提升
        - props 父子数据通信
        - 组件只需要负责显示，性能更好


- vue 语法考点安排
    - 插槽
    - toRefs 的理解 
        pinia 解构多个响应式共享状态的时候，我们使用 toRefs
        将store 变成组件方便解构的响应式对象
        当一个响应式对象直接解构时，属性会丢失响应式，原因是：解构出来的是值，使用toRefs()可以让其不丢失
        toRefs 将响应对象拆解为多个独立的响应式引用对象
    - keep alive 
        vue 性能优化的语法
        - router-view 路由的切换，组件会重新渲染
        - 首页不应该被卸载，频繁的回到首页，为了提升体验，keep alive 
            不卸载组件，只切换
        - 任何需要缓存的组件
        - v-slot 插槽指令 指定内部的 slot 部分即渲染组件
        - keep-alive 全局组件，缓存组件 性能优化
            - include route-name 数组 route.meta.cache | route.meta
            keepAlive  exclude
            - computed 计算属性 + useRouter 
                router.allRoutes().filter.map()

    - watch 
    - 懒加载 
    - 性能优化
        - 路由懒加载
        - gradient
        - vite vant加载
        - keep-alive 
        
    - 防抖节流

- 项目写法
    - 先选择项目
        AI 豆包/通义千问/星火
        大厂的热门项目 小红书 蔚来 小米 ...... 移动端的
    - vant 
    - hmtl5
    - pinia toRefs() 流程
        npm i vue-router pinia
    - 项目架构
        - src 开发目录
            - router
            - store
            - views
            - components
            - assets
            - untils
            - api
            - hooks

- 首页功能介绍
    
- 登录页功能介绍
    - van-form model rule 
    - van-file checkbox 自定义
        template #input
        van-checkbox v-model="checked"
        文字。。
    - ts interface 约束 LoginInfo
        ref<boolean>
