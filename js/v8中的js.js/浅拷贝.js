// let obj = {
//     a:1
// }
// // let obj2 = Object.create(obj) //凭空创建一个新对象
// let obj2 = Object.assign({},obj)

// let arr = [1,2,3]
// let arr2 = [].concat(arr)

let arr = [1,2,3,{a:1}]
let arr2 = arr.toReversed().reverse  // arr.slice(0)    // [...arr]
arr[3].a = 2
