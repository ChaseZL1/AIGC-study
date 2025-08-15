const target = {
    a:1,

}
const source ={
    //对象的嵌套
    b:{
        name:'小明',
        hobbies:['篮球','足球'],
    },
    
}
const newtarget = Object.assign(target,source)
target.b.name = '小绿'
// 数组的嵌套
target.b.hobbies[0] = '跑步'
console.log(source)
