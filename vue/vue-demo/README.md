# vuex 带来了数据流管理
- 小项目不需要用 vuex/pinia 但大型项目 就好像你开了一家大公司之后 需要找一个专职的财务， 它就是vuex 管理好数据

- 专业打理数据流
- 把数据收归于中央
    归财务管 要用钱向财务申请 按规定申请 

- npm i vuex
    插件 install use
- 读状态
    useStore
    computed store.state.count
- 写状态
    store.dispatch('increment') dispatch 一个action
    action 执行一下 最后执行commit(action可以直接解构) 提交修改mutation 修改状态
    state.count 值发生改变，所有用到它的地方全部更新 

const state ->
export default createStore ->const store = useStore() 


App.vue中提交申请store.dispatch('increment')
index.js中actions将修改提交给mutations
mutations中执行修改