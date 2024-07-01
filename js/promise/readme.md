# event loop

- javascript 是单线程语言
- JS 代码的执行顺序和编写顺序可能不一样
- Event loop 是JS的执行机制
    - script 脚本是第一宏任务
    - 让同步任务快速执行掉
    - 异步任务先会放到一个 event Table 中。
        click () => {}
        settimeout ()
    - 系统进入 idle 状态
    - 检测 event table 是否有任务 要执行
    - 任务放入 Event Queue(事件队列)
    - 执行
    - 循环检测 Event Loop
    - Event table 空了
    - idle 状态

- promise 控制执行流程

