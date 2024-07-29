# v3后台管理系统

- 实习项目，外包必备
    - 后台出了问题，不是大事
        给小编、销售、老板 用的，与用户端产品联动
    - 什么项目都要有一个后台
        外包 加个需求

- vue 组件库 ElementPlus
    npm i element-plus
    - main.js use ElementPlus 和加载css
    - 这个东西太大了，页面加载太慢了
    - 按需加载 用什么就引入什么
    一个个use

- 路由
    - 放心使用 history 不用在意 hash 的兼容性
    - 路由守卫
        - 权限 登录
        - 身份权限 每个身份权限可能不一样
            admin user

- 五星路由功能
    - 俩种路由形式的优缺点
        - hash 兼容性好，但形式不好
        - history 兼容性差，但是和后端路由一致
        - 用哪种要结合项目分析
            - 后台系统 自己人用 history
            - 用户项目 要考虑兼容性，用hash，用户端移动端项目不太需要兼容性 用 history 也可以
            - hash(用户+PC产品)
    - 路由的懒加载
    - 二级路由

    - 路由守卫
        - 登录鉴权 auth
        - 角色权限 role -> admin user  ['']
    - 403/404
    - meta 属性的用法
        - title document.title 页面标题
        - auth login
        - permiss role 
    - NProgress 进度条
        优化用户体验
        router.beforeEach
        router.afterEach
    - history 概念展示出来
        访问历史 router.link 点击
        地址栏切换
        useRouter push pop go(-1)


- ElForm 的用法
    - ElementPlus UI组件库的Form 组件
    - ElForm ElFormItem ElInput ElCheckbox 
    - v-model 双向绑定 reactive {username,password,.....}
        - ElForm :model="param" 
    - validate rules 配置一下
        - 对form 进行 ref 绑定 ， 绑定的是Form 组件
        - 提交之前 valid一下 Form 对象上有validate方法
    - 提交 -> 反馈成功或者失败 -> 跳转


- pinia 
    - 状态管理
    - 比 vuex 更年轻更好用
    - app.use(createPinia())
    - 


- 全局状态设计
    - collapse 状态 true||false 
        - 窄屏的pad 
    - permiss 权限状态
        - 跨组件层级访问是常态
        - key，defaultList
        - defaultList 可用于计算 login.vue ms_name this.handle_set key
        - router.js 403
        - 任何需要校验权限的地方

- Objecct.entries 的用法和应用场景
    - es6 新增的遍历对象方法
    - Object.keys() Object.valus 的基础上将 key,value 作为一个数组的1，2项返回二维数组
    - app.component 全局声明组0件的时候 一次性的把ElementPlus/icon 全部注册 
    - for of + 展开运算符 就完成了组件的全局注册
    - ElementPlus 设计得很好，个人开发者可能用icons，企业一般会有自己的icon
        ElementPlus 将icons拆开，更轻，同时也提供了定制性 


npm i nprogress
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
NProgress.start()  // 开始进度条
NProgress.done()  // 结束进度条

<el-form size="large" :model="param" :rules="rules"> ->
<el-form-item prop="username"> ->
const rules 
 

npm i @element-plus/icons-vue
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

 