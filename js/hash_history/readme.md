# hash router

- http 协议是无状态的，服务器端是不可以主动向浏览器推送内容
- 请求新的资源 / -> /page2 , 重新发送请求 
- 服务器返回所有的html
- 单页应用SPA  Signle Page Application 带来全新的用户体验
    加载快，不会白屏 页面快是第一要义 
    - url 一定改变 -> 浏览器地址栏改变 但不能去重刷新整个页面 #/page2 
    - 锚链接 
    - hashchange 事件 + ajax DOM router-view views/Component 
- 既不能跳页，又要动态更新界面，SPA -> 手机 App 差不多

- handle.call(this)
    可以在处理函数中拿到路由对象的所有东西