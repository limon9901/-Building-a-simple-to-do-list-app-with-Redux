import React from 'react'
import TodoList from './component/TodoList'
import Preferences from './component/Preferences'

const App = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen dark:bg-gray-800 dark:text-white bg-gray-100 text-gray-800'>
      <TodoList />
      <Preferences />
    </div>
  )
}

export default App