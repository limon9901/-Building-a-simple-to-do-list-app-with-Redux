import { configureStore } from '@reduxjs/toolkit'

import todoreducer from '../features/todos/todoSlice'
import PreferencesReducer from '../features/preferences/preferencesSlice'


const store = configureStore({
    reducer: {

        todos: todoreducer,
        preferences: PreferencesReducer
    }
})
export default store