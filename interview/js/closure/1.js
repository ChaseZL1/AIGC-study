//add函数 3个参数 
//add.length 3 
function add(a,b,c) {
    return a+b+c
}

add(1,2,3)
//柯里化 手写curry函数
function curry(fn){
    // //递归
    // //返回一个函数
    // let judge =(arg)=>{
    //     if(arg.length === fn.length) return fn(arg)
    //     return (ag)=>judge(arg,ag)
    // }
    // return judge
    
    //fn 是形参 是最终要执行的功能 闭包中的自由变量 词法环境
    //curry 函数可以包装fn 慢慢收集参数
    //...args 表示所有的参数 自由变量
    let judge =(...args)=>{
        // 任何地方都可以访问定义时候的fn
        // es6 reset 运算符
        if(args.length == fn.length) //递归的退出条件
        {
            return fn(...args)
        }
        return(...newArgs)=>judge(...args,...newArgs)
    }
    return judge
}
let addCurry = curry(add)
//逐步去获取函数需要的参数 当到达fn需要的参数数量之后 执行结果
// addCurry(1)(2)(3)
console.log(addCurry(1)(2)(3));
