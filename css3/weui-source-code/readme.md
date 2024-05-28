# 如何入手微信生态css开发
## WEUI的第一个组件Button

- weui
    微信UI库 

- button
    - 标签 
    页面由标签组成 看成小兵 
    - 组件 
    页面由组件组成 

- BEM 命名国际规范
    - 新手在写页面时，结构一般不会有太大问题，但会在取类名的时候浪费时间（元素之间不关联，每个都会取独立的名字）
    - Block Element 隶属 __                             B
    - page  Block 区块  
    - _hd _bd _title _desc    Element 子元素            E
    - Modifier                                          M 
        状态， _primary _default 

- html 语义化标签
    p div    区别


- demo
    .cells block 
        .cells_title 
        .cell
            .cell_hd
            .cell_bd
            .cell_ft