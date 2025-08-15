# 深拷贝和浅拷贝
- Object.assign()
    - 浅拷贝 简单 功能强大
    - Object.assign() 方法用于将一个或多个源对象的所有可枚举属性复制到目标对象，并返回修改后的目标对象，常用于对象的浅拷贝或属性合并。
    - 返回的不是新对象
    - 不支持深拷贝
    - 如果源对象里面有复杂数据类型。当目标对象的复杂数据类型属性修改时，源对象的对应的属性也会修改
    - 怎么支持深拷贝
        - 

    - 面试官的想法
        - 深拷贝和浅拷贝是必考内容
        - 以Object.assign()开场
            - 面试是当面展示自己
            - API细节 -> 浅拷贝 业务场景(怎么使用的) -> 赋值+引用浅拷贝 -> 底层原理
        - JSON.parse(JSON.stringify())
            - 可以实现深拷贝
            - 但是有问题
                - 不能拷贝函数(不知道怎么序列化)
                - 不能拷贝Symbol    
                - 不能拷贝undefined
                - 不能拷贝循环引用的对象
            - 勾引对方考察手写深拷贝
            - 赋值和引用的概念
                - 简单数据类型和复杂数据类型 内存分配不一样
        - 如何拷贝 看业务
            - 如果是简单数据类型 = 就好
            - 如果是浅的对象和类型
                Object.assign()
                Array.prototype.slice 
            - 简单深拷贝
                Object.parse(Object.stringify())
                JSON.stringify的序列化规则
                undefined、function、Symbol不是合法的 JSON值
            - 手写实现 高级深拷贝
                - JSON.stringify()没有办法拷贝的
                - 拷贝、简单、遍历、复制
                - 深度、递归




