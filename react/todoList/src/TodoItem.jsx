import { Component } from 'react'
import './TodoItem.css'

class TodoItem extends Component {
    render() {
        return(
            <form >
            <div>TodoList</div>
            <button>删除</button>
            </form>
        )
    }
}

export default TodoItem