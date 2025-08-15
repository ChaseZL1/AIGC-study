# 为什么会跨域?
- 浏览器存在同源策略(为了安全)
- https://192.168.13.0:3000/home
- 协议-域名-端口 都相同才叫同源
- img link script 一些媒体标签 被同源策略排除在外 不受同源策略的影响

# 解决方案
1. JSONP
    前端使用script标签的src属性不受同源策略的限制,来发送请求,携带参数callback向后端发送请求,并在windows全局添加callback函数体,后端收到请求后返回前端一个callback调用形式的字符串,并将要返回的数据作为callback的实参，前端拿到这个字符串视为函数调用直接执行callback函数，拿到数据

    需要前后端配合,而且只能发get请求

2. cors
    通过在响应头中加入一些额外的字段，比如access-control-allow-origin允许访问资源的源、允许的http方法、允许的请求头等等,来通知浏览器此时同源策略不需要生效

3. WebSocket
    socket协议不受同源策略的限制

4. postMessage
    父级页面使用postMessage向使用iframe内嵌在自己内部的子级页面进行相互通讯

5. document.domain

6. nginx
    在服务器上安装一个nginx 它提供了配置文件 只需要修改一些配置项就可以实现启动一个代理服务 同node代理一样