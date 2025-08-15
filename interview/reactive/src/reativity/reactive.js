import { effect } from "vue";
import { mutableHandlers,shallowReactiveHandlers } from "./baseHandlers";

export const reactiveMap = new WeakMap();
export const shallowReactiveMap = new WeakMap();
export const ReactiveFlags = { //代理的标记
    IS_REACTIVE:'__v_isReactive',
}



export function reactive(target){
    return createReactiveObject(target,reactiveMap,mutableHandlers);



}

export function shallowReactive(target){
    return createReactiveObject(target,shallowReactiveMap,shallowReactiveHandlers);

}



function createReactiveObject(target,prxyMap,proxyHandlers){
    if(typeof target !== 'object'){
        return target
    }
    // 如果是对象 判断曾经是否被代理过
    const existingProxy = proxyMap.get(target)
    if(existingProxy){
        return existingProxy
    }

    const proxy = new Proxy(target,proxyHandlers)
    proxyMap.set(target,proxy)
    return proxy
}
