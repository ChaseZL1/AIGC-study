// 所有的接口请求都在这
//fetch 用fetch写会很乱，
//axios 
import {service} from './request' //服务器接口放这里，方便修改
//第一个接口是文章列表
export const getPosts = () =>{
    return service.get('/posts')
}
//文章详情的接口
export const getPostsById = (id) =>{
    return service.get(`/posts/${id}`)
}
//相关文章的接口
export const getRecommendPosts = (id) =>{
    // return axios.get(`http://localhost:3001/posts/${id}`)
    

}
