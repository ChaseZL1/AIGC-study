//Object.defineProperty
var obj ={

}//对象
//es5 就提供的API
//react和vue的最新版 对浏览器有要求
Object.defineProperty(obj,"num",{
    value:1,
    configurable:true,
    writable:true,
    enumerable:true,

    // get:function(){
    //     return 1
    // }

})
// obj.num = 2

// delete obj.num

// console.log(obj.num);
for(let key in obj){
    console.log(key+":"+obj[key]);

}
console.log(Object.getOwnPropertyDescriptor(obj,"num"));    
Object.defineProperty(obj,'name',{
    writable:true,

})
obj.name = 'Bob'
console.log(Object.getOwnPropertyDescriptor(obj,"name"));    
