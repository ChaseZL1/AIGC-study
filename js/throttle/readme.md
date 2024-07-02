# 节流

- 在一定时间内一定执行一次
    闭包
    - last deferTimer
    - 第一次直接执行，last有了值
    - if(last && now - last < delay ) 不可以执行的时间内的频繁触发
    - last 的更新 else  执行
    - 如果用户不触发 keyup 了 
    - 如果用户不触发keyup了，如何让最后一次 keyup 在执行一次？
        killTimeout + setTimeout  last 更新


- 性能优化 
- **闭包** + 定时器

## 浏览器底层原理
- 请介绍浏览器内核 

    css 内核不同，兼容性不同， 
                -webkit-tap-highlight-color:transparent
                -webkit-scroll-behavior:smooth;
                display:-webkit-flex;
    - 每家浏览器厂商内核不一样
        webkit(内核) 来自 safari(浏览器) 、 chrome(浏览器) 移动端统一，没啥兼容性的难度 
        chrome 已经升级到 blink 内核 ， webkit 的升级版
        360浏览器 ... 都是套了 webkit 的壳子 
        Trident(内核) IE(浏览器)
        Gecko(内核)   firefox(浏览器)
    - 分成俩部分 
        1. 渲染引擎 render engine html + css 
        2. JS 引擎 V8引擎 
        在前端俩个都用
        在后端只需要用到 JS 引擎

    - 渲染引擎怎么工作
        输入URL 到 看到页面 
        1. 渲染引擎 印刷机 页面其实就是一张图片 由渲染引擎画出来的，电脑的帧率
        经历一个过程 要了解之后才能 性能优化
        - html 解析器 html -> DOM树
        - css 解析 CSS -> CSSOM树
        - 渲染树 DOM + CSS OM -> 渲染树 
        - 图层+布局计算模块  Layout 树  会用到盒子模型
        - 视图的绘制模块  页面图
        最开始显示的静态页面
    为什么css要在head引入
    script要在底部

    - JS引擎介入

    css 是阻塞的吗？    会阻塞的 在渲染引擎工作的时候阻塞(等待css解析完成) 在下载的时候不阻塞
    html 解析          

    css 选择器的性能 
    *的性能不好 它会去匹配所有元素 
    *{
        margin:0;
        padding:0;
    }

    body,div,dl,dt,.....{
        margin:0;
        padding:0;
    }

    