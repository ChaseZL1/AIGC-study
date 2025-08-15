# 响应式底层原理
- DOM API -> 响应式业务 自动化
- Object.defineProperty(obj,"value"{
    get,
    set,

})
- 对象上的某个属性的某些行为进行一个定义,在完成本来的职责同时,去做DOM更新
    这就是响应式
- 缺点
    有点麻烦，每次只能定义一个属性
拦截行为
- obj.value
- REACT,VUE 现代前端MVVM框架 早期用Object.defineProperty
    实现响应式 现在使用Proxy

- 属性描述符(property descriptor)
    - configuable 可配置 修改或删除

