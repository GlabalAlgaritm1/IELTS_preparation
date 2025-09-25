import React from 'react'
import { createBrowserRouter, createRoutesFromChildren, Route, RouterProvider } from 'react-router-dom'
import Mainlayout from './layout/Mainlayout'
import Home from './pages/Home'

const App = () => {
  const routes = createBrowserRouter(
    createRoutesFromChildren(
      <Route element={<Mainlayout />}>
        <Route path='/' element={<Home />} />
      </Route>
    )
  )
  return (
    <RouterProvider router={routes} />
  )
}

export default App