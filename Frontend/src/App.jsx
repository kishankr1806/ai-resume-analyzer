import './App.css'
import { useState } from 'react'
import { RouterProvider } from "react-router";
import { router } from './app.routes.jsx';
import { AuthProvider } from './features/auth/auth.context.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='min-h-screen bg-gray-900 m-0 p-6'>
      <AuthProvider>
        <RouterProvider router={router}>
          hello world
        </RouterProvider>
      </AuthProvider>
    </div>
  )
}

export default App
