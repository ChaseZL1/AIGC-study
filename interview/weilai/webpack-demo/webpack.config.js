// vite 容易上手，webpack 有难度 要配置
// commonjs node 模块化方案
// 启动一个 server 5173 
// index.html 首页
// src/main.js 入口
// 打包 bundle webpack 一切静态资源皆可打包
module.exports ={
    mode:'development',//针对开发环境打包
    entry:'./src/main.js',//入口
    output:{
        filename:'bundle.js',//出口
        path:path.resolve(__dirname,'/dist')//出口路径
    },
    devServer:{
        contentBase:path.join(__dirname,'publi
    }
}
