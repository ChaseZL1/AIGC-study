let arr1 =[
    {
        name:'张三',
        hobbies:['篮球','足球'],
    }
]
let arr2 = JSON.parse(JSON.stringify(arr1))
arr2[0].name = '李四'
arr2[0].hobbies.push('跑步')
console.log(arr2);
console.log(arr1);


