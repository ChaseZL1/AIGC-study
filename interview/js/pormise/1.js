//读取1.html里面的内容
//读取完成之后 打印 读完了 
const { log } = require('console')
const fs = require('fs') // 引入js 内置的文件模块
const readFilePromise = new Promise((resolve,reject)=>{
    fs.readFile('./1.html',(err,data)=>{
        console.log(data.toString());
        if(err){
            reject(err)
        }
        resolve(data)
    })
})
readFilePromise.then(()=>{
    console.log('1111');
})
