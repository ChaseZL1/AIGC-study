let obj ={
    a:1,
    b:2
}
//obj['a']

function updateView(){
    console.log('更新视图');
    
}

let value = obj.a

//数据劫持
Object.defineProperty(obj, 'a', {
    get(){  // 取值
        return value
    },
    set(val){  // 设置值
        value = val
        updateView()  // 视图更新
    }
})

console.log(obj.a);
console.log(obj.b);

//1. 使用数据劫持函数,递归的劫持对象上的多层属性
//2. 直接修改数组的length属性是无效的
//3. 对象上不存在的属性无法被劫持
//4. 重写数组上的方法


