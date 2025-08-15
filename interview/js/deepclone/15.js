const obj = {a:1,b:2}
// 太常用了 大型语音都内置了[].{}
// HashMap 字典 O(1) 
const target = new Map(); //实例化es6 新的数据结构
target.set('c',3);
console.log(target.get('c'));
target.set(obj,4) // 和JSON不一样的地方
console.log(target.get(obj));

let obj2 = {
    name:'111'
}
const target2 = new WeakMap();//weak 弱的
target2.set(obj2,'code')
obj2=null //内存垃圾的回收



