# 企业级vue3开发 商业项目
- 项目架构
    - vue-router 单页应用，路由功能
    
- 理解项目需求
    - url 改变 #hash 不会刷新当前页面，实现了单页应用的要求
    - hashChang 找到router-view 将相应的组件显示到router-view上即可
    - 路由分为俩种 hashHsitory #home 兼容性很好 使用的是锚链接 (兼容性好 = 大部分浏览器能运行) 
        localhost:5173#home 
        localhost:5173#about
    - 来自锚链接 的原生能力
        <a href = "#home"></a>
        <a name = "home"></a>
        url + '#home' 同时把我们送到home部位，页面不刷新

- tailwindcss 原子css，外包的好帮手 95%的css不用写了
    - npm install -D tailwindcss postcss autoprefixer
    - npx tailwindcss init -p
    
- tailwindcss 
    - 原子css
    - 4 1rem
    - py  ml  
    - 给css带来了语义化
    
- 复杂的页面状态
    - input 兼具API-KEY 的保存和openai 的聊天
    - 状态驱动界面

- 手写chatgpt
    - openai聊天模型
        - model:gpt-3.5-turbo
        - messages 上下文 
            最近几次的聊天内容都发给大模型 上下文越多，反馈越准确
        - role的概念
            - system    chat bot角色
            - assistant openai 派出一个助理
            - user      提问
            assistant   回答