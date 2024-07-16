# vue 动画
- 页面动态效果
    - transition css属性的切换
    - animation 复杂 
    - js stylue + requestAnimation
    - v-if/v-show 切换组件的时候带来动画

- vue 提供了一些内置组件 比如Transition 
- <components :is=""

- 良好的编程风格
    - BEM 命名规范
    - 组件的思维
    - 优质的 html/css 代码
    - @import 分门别类的写css 将css模块化，一定要下关键字
        - app.css 
        - card.css
        - animation.css
        
        
- 字节级别 动态效果
    - css transiton 切换类名实现
    - css animation 
    - 如果要更细致的定制效果,添加一些内置的类似生命周期的钩子类名 
        vue提供了transition 类名 
        v-if/v-show 切换组件/html片段的效果，动画，内置组件transition 更好的服务于动画定制 
        .v-enter-from(开始) .v-enter-active(激活) .v-enter-to(动画期类名)
        .v-leave-from(开始) .v-leave-active(激活) .v-leave-to(动画期类名)
    
    - 如果想定制呢？ name="slide" 考点：有没有把vue的文档细致看一次
    - animation 只需要定制enter-active-class 和 leave-active-class 
    - 上专业的**animation.css**
        - transition 支持 class 特性 animate-tada
        enter-active-class leave-active-class
        








- opacity 和 display:none 的区别

- transform 变基
    scale3d css性能优化 渲染交给gpu加速
    动画不会影响周围的文档流