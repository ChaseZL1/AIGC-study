- 重绘和重排
    - 概念
        重排：
            当布局信息发生改变的时候，重新排列布局
        

        html DOM树 + css OM树 => render tree
        Layout tree 分层 图层合成 
        渲染引擎 -> 绘制
        动态修改
        JS引擎 ->

        重排一定重绘
        重绘不一定重排

- 如何优化
    - 从js引擎 -> 浏览器渲染引擎，有点慢
        - .style.color
        - .style...
        - 减少style 用类名切换
        - 让DOM先下线 
            display:none
            文档碎片
        - 动态效果不用style来做，交给css动画(浏览器优化)
    - 1w条数据怎么渲染？
        - 举个例子 
            - 文档碎片
            - 定时器
            - requestAnimationFrame 比 setTimeout 更加靠谱
              刷帧率 
            - 减少 offsetWidth offsetHeight getBoundingClientRect 等属性的调用，立马出发重绘重排


- git 操作
    - 日常 git 提交
    - branch 分支 在自己的分支上面做事情 
        然后再合并到主分支
    - 规范
        commit 记录
    - log 
    - 回退 比对
    - 廖雪峰 https://liaoxuefeng.com/books/git/introduction/

- get post 区别
    - post 更加安全
    - get的长度有限制
    - 请求行 ：协议版本 + URL + 请求方法
    - 根据 restful 一切皆资源
    - GET 请求
    - POST 新增
    - PATCH/PUT 修改
    - DELETE 删除
    
- vue 组件通信
    - 父子组件通信
        - definePorps defineEmits 数据原则 缺点：要一级一级传递
        - pinia 共享 中央store 
        - provide/inject vue-router 看了vue源码
        - vuex mutations
    - 掘金热点文章

- vue 2/3 的区别
    - 一些老项目用的是vue2 需要更新
        复杂的时候 vue3 比 vue2 有优势
    - composition API
    - vue2类式编程 this 受限于 data methods computed。。。
    - 生命周期
    - ts vue3 全面支持 ts大型项目
    - 响应式原理 defineProperty proxy
    - diff算法

- 如何判断空对象
    - 