// - 括号的匹配
// - 排序
// - 斐波那契 动态规划 递归 
// 递归 效率低 容易爆栈(push 执行栈) 重复计算

// function fib(n){
//     if(n == 0 || n == 1 ){
//         return 1;
//     }
//     return fib(n-1) + fib(n-2)

// }
// 递归 自顶向下的思考 推出条件，递归的公式
// 重复计算 爆栈 
// 换一种思想 自低向上，迭代推导，动态规划 
// 

function fib(n){
    if(n <= 1) return n
    let fib =[0,1];
    for(let i = 2 ; i <= n ; i++){
        fib[i] = fib[i-1] + fib[i-2]
    }
    return fib[n]
}