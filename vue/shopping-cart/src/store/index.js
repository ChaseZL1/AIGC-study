import { createStore} from 'vuex'
// vuex pinia  vuex会复杂一点 中央仓库的概念 store 单例 
import cart from './modules/cart'
import products from './modules/products.js'
// 仓库 
// 分子仓库
// 
export default createStore({
    //全局状态 简单 数据一多 不好维护
    state:{
        count:0,
    },
    //模块化状态
    modules:{
        cart,       //负责购物车状态
        products,   //商品状态
    }
})