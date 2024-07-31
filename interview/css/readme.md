# 说说你对css盒子模型的理解

    1. 是什么？
        当浏览器在渲染一个html容器时，会根据某一个标准来绘制出一个矩形，该矩形包含 content,padding,margin,border 
    
    2. 有哪些盒模型
        - 标准盒模型:width = content.width  
                    盒子的总体宽度= width + padding + border + margin
        - IE盒模型:width= content.width + padding + border 
                    总宽度= width + margin
            
    3. 切换
        box-sizing:border-box || content-box  前者为IE盒模型 后者为标准盒模型


# 说说css中的选择器有哪些？优先级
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
    
# 说说 em,px,rem,vw,vh 的区别
- 是什么：都是css中的单位，这些单位灵活使用可用于做不同的适配

- 区别：相对单位，绝对单位
    相对单位：em rem vw vh
        em:相对父级的
        rem:相对根

# css中有哪些隐藏容器的方式？区别是什么?
1. display:none;        无文档流，无法绑定点击事件
2. opacity:0 透明度     有文档流，可以绑定点击事件
3. width:0 hinght:0     无文档流，无法绑定点击事件
4. visibility:hidden    无文档流，无法绑定点击事件
5. clip-path:    截取   有文档流，无法绑定点击事件