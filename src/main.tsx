import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import './index.css'
import App from './App.tsx'
import Blog from './components/Blog.tsx'

let router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/blog',
    element: <Blog />
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
