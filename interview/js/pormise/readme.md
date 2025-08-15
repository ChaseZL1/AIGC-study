# promise

- CPU 轮询
- 同步任务,异步任务
    异步任务
    先跳到后面去执行
    代码的编写顺序和执行顺序不一样
    异步任务比较花时间
- 有一个需求
    将 111 的输出放在 222 后面
    控制执行顺序

## Promise 的底层理解
画个饼
- 异步任务需要一些时间，不管的话，跳到后面执行
    代码的可读性不好 代码的编写顺序和执行顺序不一致
- 如果要控制这个执行顺序 new 一个 Promise 
    const p = new Promise((resolve,reject)=>{
        
    })
    Promise 是一个类 专门用于解决异步问题
    其原型上面有一个 then 方法 
- 异步任务放到 Promise(fn) 的 fn 中
- 当 fn 里面的任务结束之后 调用 resolve 
    p.then(()=>{

    })
    就可以运行
- 我们把任务放到 then 之中就可以把执行的流程交给resolve来执行 

## 控制执行的流程的es6 套路
- new Promise() //请Promise 类 控制异步流程
- (resolve) =>{} //executor 耗时性的异步任务 setTimeout readFile fetch ....
- .then 原型方法
- resovle() 后执行then里面的方法

- promise .then 升级到 async await 成对出现的
    async 用于修饰函数 函数里面有异步任务
    await 等待异步任务完成 异步变同步
