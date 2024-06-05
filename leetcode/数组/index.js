// const arr = [1,2,3,4] //数组字面量
// const arr = new Array(7).fill(0) //创建一个有7个0的数组

//const arr = [1,2,3,4]
// for (let i = 0; i < arr.length; i++) {
//     if(arr[i]>2){
//         break               //for()下面的代码还可以执行
//         // continue
//         // return           //直接终止v8的执行
//     }
//     console.log(arr[i]);
// }


// arr.forEach(function (item,index,arr) {
//     if(item>2){
//         return      //forEach return无法终止执行
//     }
//     console.log(item);
// })


// arr.map(function(item,index,arr){//map里面一定要有return map会自己创建一个新数组
//     return item*2
// })


const arr = [
    [1,2,3,4],
    [10,20,30,44],
    [11,22,33,44],
    [100,200,300,400],
]

for(let i=0;i<arr.length;i++){ //O(n^2)
    let item = arr [i]
    for(let j=0;j<item.length;j++){ 
        item[j]=item[j]+''
    }
}
