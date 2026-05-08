import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toggleDarkMode } from '../redux/features/preferences/preferencesSlice';

const Preferences = () => {
    const darkMode = useSelector((state) => state.preferences.darkMode);
    const dispatch = useDispatch();
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark')
        }
        else {
            document.body.classList.remove('dark')
        }
    }, [darkMode])
    return (
        <div className='flex mt-12 flex-col items-center space-y-4'>
            <h2 className='text-xl font-bold '>Preferences</h2>

            <p>Dark Mode: {darkMode ? "Enabled": "Disable"}</p>
            <button onClick={()=> dispatch(toggleDarkMode())} className='px-4 py-2 bg-blue-500 rounded hover:bg-blue-700'>Toogle Dark Mode</button>
        </div>
    )
}

export default Preferences