import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './pages/App'
import Login from './pages/Login'
import Employees from './pages/Employees'
import Attendance from './pages/Attendance'
import Payroll from './pages/Payroll'

const router = createBrowserRouter([
  { path: '/', element: <App />,
    children: [
      { index: true, element: <div style={{padding:16}}>Welcome to WorkforcePro</div> },
      { path: 'employees', element: <Employees/> },
      { path: 'attendance', element: <Attendance/> },
      { path: 'payroll', element: <Payroll/> }
    ]
  },
  { path: '/login', element: <Login/> }
])
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>)
