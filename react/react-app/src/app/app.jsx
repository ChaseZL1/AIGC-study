// 根组件 
// react 使用函数创建组件 一定返回JSX 返回JSX才叫组件 否则会报错
// 组件不同于html，一堆的html + css + js 幻灯片组件
// 页面由组件组成 (更利于复用)
import AppHeader from './components/app-header.jsx';

const App = () =>{
    const element = (
        <div className='container'>
            <AppHeader name="吴彦祖"/>
            <AppHeader name="彭于晏"/>
        </div>)
    return element 
}
// module 模块化输出
export default App //向外输出