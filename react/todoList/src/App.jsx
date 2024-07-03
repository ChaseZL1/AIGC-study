import { Component } from 'react' //component 组件模板
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos:[
        {
        text:'吃饭',
        completed:false
      }
    ]
    }
  }

  addTodo = (text) =>{
    this.setState({
      todos:[
        ...this.state.todos,   //拿到之前的todos
        {
          text,
          completed:false
        }
      ]
    })
  } 

  render(){
    const {todos} = this.state
    return (
      <div className='todo-app'>
        <h1 className="todo-app__title">Todo List</h1>
        <TodoForm
          addTodo = {this.addTodo}
        />
        <TodoList
          todos = { todos }
        />
      </div>
    )
  }
}


export default App; //模块化
