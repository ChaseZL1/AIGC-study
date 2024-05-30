"use strict";

(function(){
    //有什么方式 a可以来到全局作用域
    a = 1;//当没有use strict 定义a时前面什么都没有默认定义在全局

})()

console.log(a);
//var a = 2;
