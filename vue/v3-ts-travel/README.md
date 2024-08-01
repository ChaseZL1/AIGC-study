# 大厂项目技能点分析
- 全家桶
- 不要搞后端 时间急的话不搞 先使用假数据
- 用TS Typescript js超集
    - 在路由配置文件添加 RouterRecordRaw 类型约束  
    - pinia 里面 所有的响应式数据都要添加类型约束 ref<XXX[]> <>里面是泛型
    - types 目录是类型定义的专属目录，按模块声明类型
        export type typeName = { type 不属于 js , 是 ts 的 }

- hooks - useRouter 手写自定义一个hook 
- 高质量的组件 
- tailwindcss 做界面 css能力比较强 
- html5 的能力点 
    - 语义化标签 
    - localStorage 
    - observer
- es6
    - es6 module 
        import from + export/export default 
        import * as R 引入所有的
        import R,{x,y} from ''
        import type R 
