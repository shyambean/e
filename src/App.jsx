import React from 'react'
import Header from './Component/Header'
import Footer from './Component/Footer'
import {Route, Routes} from 'react-router-dom'
import Home from './Pages/Home'
import Category from './Pages/Category'
function App() {
  return (
    <>
    <Header/>
    <Routes>
    <Route path='/'element={<Home/>}/>
    <Route path='/cat/:cid' element={<Category/>}/>
    </Routes>
    <Footer/>
      
    </>
  )
}

export default App
