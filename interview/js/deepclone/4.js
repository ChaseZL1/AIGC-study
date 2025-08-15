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
// Object.assign(target,source)
const newObj = JSON.parse(JSON.stringify(source))
// console.log(newObj);
newObj.c=2;
console.log(newObj);
console.log(source);


