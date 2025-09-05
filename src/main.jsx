import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Vision from './pages/Vision.jsx'
import Products from './pages/Products.jsx'
import Market from './pages/Market.jsx'
import Team from './pages/Team.jsx'
import Contact from './pages/Contact.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'vision', element: <Vision /> },
      { path: 'products', element: <Products /> },
      { path: 'market', element: <Market /> },
      { path: 'team', element: <Team /> },
      { path: 'contact', element: <Contact /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
