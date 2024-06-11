function shallowCopy(obj){
    let obj2 = {}
    for(let key in obj){
        //key 是不是obj显示具有的
        if(obj.hasOwnProperty(key)){  //hasOwnProperty(key)判断是不是显示具有
            obj2[key] = obj[key] 
        }

    }
    return obj2;
}
let obj = {
    a:1,
    b:{n:2}
}


console.log(shallowCopy(obj));