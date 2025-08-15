// 怎么用的
// 默认值 用户会传的 Object.assign()收入囊中
// 合并默认值和用户传入的值 目标对象的{}空对象 合并配置文件对象
// Option 是会传入的对象
function createUser(options){
    const defaluts = {
        name:'用户',
        age:18,
        isAdmin:false,
    }
    const config = Object.assign({},defaluts,options)
    console.log(config);
    

}
createUser({
    name:'张三',
    age:20,
    isAdmin:true,
})

const baseConfig ={
    api:'/api',
    timeout:500
}
const envConfig ={
    debug:true,
    timeout:1000
}

const finalConfig = Object.assign({},baseConfig,envConfig)
console.log(finalConfig);



