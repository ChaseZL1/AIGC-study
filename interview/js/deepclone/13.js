const target = {
    field1: 1,
    field2: undefined,
    field3: 'hxt',
    field4: {
        child: 'child',
        child2: {
            child2: 'child2'
        }
    }
}
// console.log(JSON.parse(JSON.stringify(target)));

//递归加上拷贝
//缺点是对数组支持不好
function clone(source){
    if(typeof source === 'object'){
        let cloneTarget = {} //分配了新空间
        for(const key in source){
            cloneTarget[key] = clone(source[key])

        }
    }else{
        return source
    }
}
let obj = clone(target)
obj.field4.child='objchild'
console.log(obj);
console.log(target);



