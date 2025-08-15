# 1.说说你对css盒子模型的理解

    1. 是什么？
        当浏览器在渲染一个html容器时，会根据某一个标准来绘制出一个矩形，该矩形包含 content,padding,margin,border 
    
    2. 有哪些盒模型
        - 标准盒模型:width = content.width  
                    盒子的总体宽度= width + padding + border + margin
        - IE盒模型:width= content.width + padding + border 
                    总宽度= width + margin
            
    3. 切换
        box-sizing:border-box || content-box  前者为IE盒模型 后者为标准盒模型


# 2.说说css中的选择器有哪些？优先级
    1. id 选择器
    2. 类名选择器
    3. 标签选择器
    4. 后代选择器 div p{}
    5. 子集选择器 >
    6. 兄弟选择器 + 只选择它相邻的而且在它下面的
    7. 群组选择器 ,
    8. 伪类选择器 :hover
    9. 伪元素选择器 ::after{content:hello}
    10. 属性选择器 .two[data-index]{color: blue;}
    
    - 优先级
        important > 内联样式(写在标签里面的) > id > class > 后代,子集,兄弟(这三者优先级相等) > 标签 

    - 哪些属性是可以继承的
        和文字相关的 
    
# 3.说说 em,px,rem,vw,vh 的区别
- 是什么：都是css中的单位，这些单位灵活使用可用于做不同的适配

- 区别：相对单位，绝对单位
    相对单位：em rem vw vh
        em:相对父级的
        rem:相对根

# 4.css中有哪些隐藏容器的方式？区别是什么?
1. display:none;        无文档流，无法绑定点击事件
2. opacity:0 透明度     有文档流，可以绑定点击事件
3. width:0 hinght:0     无文档流，无法绑定点击事件
4. visibility:hidden    无文档流，无法绑定点击事件
5. clip-path:    截取   有文档流，无法绑定点击事件

# 5.清除浮动的方法
1. 把父容器设为BFC容器 overflow:hidden
2. 在浮动元素的最后添加一个空容器，在它身上添加: clear:both; 不能用最后一个元素本身来干
3. 父容器的伪元素 ::after 上做清除浮动 {content:'',display:block,clear:both}


# 6.谈谈你对BFC的理解
1. Block-formating-context 块级格式化上下文
    - BFC是css中一种块级格式化上下文的容器，它拥有一些特殊的渲染规则
        - 规则:
            1. BFC容器中的子元素依然是按照正常容器的渲染规则
            2. BFC容器在计算高度时会将里面浮动的子容器的高度也计算在内
            3. BFC容器中子容器的margin-top不会和父容器自己的marin-top重叠
        
        - 怎么可以把一个容器变为BFC容器:
            1. overflow:hidden || auto || overlay || scroll
            2. float:left || right
            3. display:inline-block || flex || inline-flex || inline-table || table-xxx || grid || 
            4. position:absolute || fixed 
        
        - 应用场景:
            1. 清除浮动
            2. 防止margin重叠
            
# 7.你有哪些方法可以实现元素的水平垂直居中？

1. 已知父子容器宽度: margin
2. 只知道子容器的宽高：position + margin负值
2. 未知子容器宽高：flex , position + translate , grid , tabel
    text-align:center 可以控制非块级的水平居中

# 8.如何实现俩栏、三栏布局
1. flex + order 中间区域优先加载
2. 圣杯
3. 双飞翼
4. 网格布局 grid
5. tabel
6. position:absolute

# 说说弹性盒子
- flex 属性可以将一个容器变成弹性容器，可以简便，响应式的实现页面布局
  有主轴和交叉轴之分，默认X轴为主轴

- 属性：
    1. 父容器：
    2. 子容器：

- 应用场景：
    1. 水平垂直居中问题
    2. 多栏布局
    
