# 防抖节流

- json-server 驱动的后端接口 API
- 把网站需要的各个模块的数据都准备好
    - users
    - posts 
    ...
    外键关联    user.id = post.user.id


## restful
- 一切皆资源
- 定义的访问资源的方式  Method  + URL
- 列出所有的用户 
- 获得某个用户  
    http://localhost:3000/users/:id
- 获得所有文章
    http://localhost:3000/posts
- 获得某篇文章
    http://localhost:3000/posts/:id

- 新增一篇文章
    POST http://localhost:3000/posts
    
## 事件
    - keyup 着急找到需要的数据
        猜你喜欢 及时查找数据 在百度上输入一个字，会推荐一些
        ajaxSuggest 最早 google 发明
    - ajax 向服务器端请求数据
        动态修改页面的能力
            要注意一定的频率 要防抖/节流
    - 这样做 服务器的压力太大
        - 一个请求就是一个并发
        - 总连接数是有上限的
        - 一个服务器的上限由服务器的 cpu/内存 决定
    
## es6 特性
    - 简洁 优雅
        箭头函数 展开扩展运算符 解构赋值    字符串模板 默认值
        promise 规避了回调地狱
    - 提升可读性 
        map 、 filter 等数组新方法 
        class 
        let const 
        Promise.then 可读性
    - 大型语言的能力 
        let const 块级作用域
        class extends 继承
        es6 模块化
        Promise async await 异步变同步 

# 防抖
    - 性能优化主题
        减少请求次数
        服务器的压力
    - 闭包 的核心考点
        - func 交给debounce 通用防抖功能函数
        - 抽象 func(要防抖的函数，延迟时间)
        - 定时器 清除上一次的定时器 
        - delay 时间内的定时器都被干掉了
        - 最后那一次可以执行（之后没输入，俩次输入超过delay时间）