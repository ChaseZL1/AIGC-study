// var num = 123 
// num.a = 'abc'
// 原始值是不能拥有属性和方法的，属性和方法只有对象才能拥有

// Number()  数字对象  
var num = new Number(123)

var str = 'abcd'    //var str = new String('abcd')
console.log(str.length);

var num = 4 //new Number(4)
num.lem = 3 //new Number(4).len = 3
// delete num.len
console.log(num.len);  