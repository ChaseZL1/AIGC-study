# 1.js数组身上有哪些方法
增: push , unshift , splice , concat 
删: pop , shift , splice , slice 
改: splice , 
查: includes , indexOf , find , findIndex , some , lastIndexof , every , findLast , findLastIndex
转换: reverse , sort , toReversed , join , toSorted(得到一个新数组)
迭代: forEach , map , filter , reduce

# 2.js字符串上有哪些方法
增: concat 
删: slice , substring 
改: trim(去空格) , trimRight , trimLeft , padStart , padEnd , replace , toUpperCase , toLowerCase
查: indexOf , lastIndexOf , includes , charAt , startsWith , endsWith
转换: parseInt : parseInt(a,2) 将a看成2进制转为10进制 如果(3,2) 则输出NAN
    split : 字符串转数组

# 3.谈谈js中的类型转换机制
- 是什么
    js存在原始类型和引用类型这俩类，通常开发过程中可能存在人为转换类型的行为，这种称之为显示类型转换，还有一种是js引擎在执行某些操作的时候会自动发生类型转换，我们称之为隐式类型转换
    - 显示类型转换：Number(xx),String(),...
    - 隐式：[] == ![]
        + - * / % if while 这些会发生类型转换

# 4.== VS ===
== 要进行隐式转换，===不用

# 5.聊聊拷贝
- js 中原始类型的值存在栈里面 引用类型的存在堆里面
- 浅拷贝：。。。
- 深拷贝：。。。
    深拷贝的新方法：MessageChannel 这个是异步的 管道通信
        function deepClone(obj){
            const {post1,post2} = new MessageChannel()

        }

# 6.说说对闭包的理解？应用场景
- 是什么？
    根据作用域的规则，内部函数总是可以访问外部函数中的变量，又因为栈的规则，一个函数执行完成之后，函数的执行上下文一定会被销毁，那么为了同时满足这俩个规则，闭包这个概念就出现了。当内部函数被拿到外部函数之外调用时，即使外部函数执行完毕，它也不能被完全销毁，被内部函数引用的部分会以一个集合的方式被保存在调用栈中，这就叫闭包

- 优缺点：
    缺点：容易内存泄漏，数据过多容易爆栈
    优点：创建私有变量，延长变量的生命周期

- 应用场景
    - 封装模块
    - 防抖节流
    - 防止全局变量污染

# 7. 说说你对作用域的理解
- 变量或者函数生效的区域
    
    1. 全局作用域
    2. 函数作用域
    3. 块级作用域 {}+let/const  注意一个暂时性死区

# 8. 说说js里面的继承
1. 原型链继承 --- 子类的实例之间会共享从父类继承到的引用类型，从而相互影响，
2. 构造函数继承 --- 无法继承父类原型上面的属性,子类的实例之间相互独立
3. 组合继承 --- 将上面俩种结合 

4. 原型式继承  let newobj = Object.create(obj) // 1.{} 2.{}.__proto__ = Object
    多个实例之间继承的引用数据是共享的 
5. 寄生式继承  将原型式封装一下，让新对象不是空对象

6. 寄生组合继承
    将上面全结合
    Child.prototype = Object.create(Parent.prototype)
    
7. class 原理就是寄生组合继承
    class Child extends Parent {
        constructor(){
            super();
            this.age = 18 
        }
    }
    

1，2，3 是构造函数继承，4是对象继承