import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Cards from './pages/cards'
import Home from './pages/home'
import RegisterPage from './pages/register'
import CreatePage from './pages/createcard'
import About from './pages/about'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RegisterPage/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/cards' element={<Cards/>}/>
      <Route path='/create' element={<CreatePage/>}/>
    </Routes>
  )
}

export default App
