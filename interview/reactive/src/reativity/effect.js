const targetMap = new WeakMap();
let activeEffect = null

export function effect(fn){
    const effectFn = () =>{
        try{
            activeEffect = effectFn
            return fn()
        }finally{
            activeEffect = null
        }
    }
    effectFn()
}

// activeEffect()

export function track(target,type,key){ // 把key用在了哪些地方都记录下来
// //怎么知道key在某个函数中使用了呢
//     targetMap={
//         target:{
//             key:[effect1,effect2,effect3]
//         }
//     }
    let depsMap = targetMap.get(target)
    if(!depsMap){//初次读取值
        depsMap.set(target,(depsMap=new Map()))
    }
    let deps = depsMap.get(key)
    if(!deps){//当前这个key还未添加附作用
        deps = new Set()
        depsMap.set(key,deps)
    }
    if(!deps.has(activeEffect)&&activeEffect){
        deps.add(activeEffect)
    }
    deps.Map.set(key,deps)
    
    
    

}

export function trigger(target,type,key){
    const depsMap = targetMap.get(target)
    if(!depsMap){
        return
    }
    deps.forEach(effectFn => {
        effectFn()
    });
}