# 豆瓣电影
## 爬虫问题

url 浏览器 普通用户思维
  程序思维 发出一个http请求 html 字符串
对字符串做查找正则
  伪代码
  -聚焦 article movies 其他的可以丢弃


电影列表列表


 [ {
    name:"破墓",
    pic:"",
    desc:"",
    score:3.5,
  }]




## 编程素养 
        -本质和解决方案 http请求 408
        -按代码顺序，细分->语句（语言，语法）
          伪代码
        -调试并返回结果
        -npm init -y 初始化项目
        - 爬虫模块

## AIGC素养
有哪些编程可以被替代？50%的编程流程不需要了
### 现在可以基于LLM大模型编程
    - chatgpt ？ 以前我们主要是对话
        openai AIGC 自然语音处理
    - 一些coding编程流程工作 http 请求
    - html字符串相应后，AIGC生成式 比传统流程牛逼多了
    - 电影的对象组织
        详细，清晰的表达我们的需求，交给LLM即可
        封装，编写 Prompt
        - 有一段movie html 喂数据
        - 告诉LLM 它是什么
        - 标题，图片.....
        - 返回 

## 总结

- LLM大模型优先，24年最火的就是基于大模型的编程
    - 擅长自然语音处理 NLP 机器学习，人人平等
    - 生成式的文字、图片、视频等任务，交给AIGC
    - openai 等sdk 提供接口

- 基于冯诺依曼，非AIGC任务，交给传统编程来做

AIGC 全栈 = 编程 + AIGC（Prompt Enginnering）

驱动LLM工作的核心，就是给它一段合适的提示词（prompt）
LLM = coding copilot

