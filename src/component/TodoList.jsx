import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, removedTodo, toggleTodo } from '../redux/features/todos/todoSlice'

const TodoList = () => {
    const todos = useSelector((state) => state.todos)
    const [text, setText] = useState([])
    const dispatch = useDispatch()
    const handleAddTask = () => {
        if (text.trim()) {
            dispatch(addTodo(text))
            setText("")
        }

    }
    return (
        <div className='flex flex-col items-center space-y-4'>
            <h2 className='text-xl font-bold'>Todo List app</h2>
            <div className='flex space-x-4'>
                <input value={text}
                    onChange={(e) => setText(e.target.value)}
                    type="text" placeholder='Add a todo' className='text-black px-4 py-2 border border-gray-300 rounded placeholder:text-black  ' />
                <button onClick={handleAddTask} className='px-4 py-2 bg-green-500 text-white rounded hover:bg-green-800'>Add</button>
            </div>
            <div>
                <ul className='w-full max-w-md space-y-4'>
                    {
                        todos.length > 0 ? todos.map((todo) => (<li key={todo.id} className={`flex justify-start items-center px-4 py-2 rounded space-x-4 shadow `}>
                            <span onClick={() => dispatch(toggleTodo(todo.id))} className={`cursor-pointer ${todo.completed ? "line-through text-gray-500 " : ""}`}>{todo.text}</span>
                            <button onClick={() => dispatch(removedTodo(todo.id))} className='cursor-pointer text-red-500 hover:underline'>Removed</button>
                        </li>)) : <li>No task found</li>
                    }


                </ul>
            </div>
        </div>
    )
}

export default TodoList 