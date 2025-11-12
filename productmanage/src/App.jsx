import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import AddProduct from './Components/AddProduct'
import EditProduct from './Components/EditProduct'

function App() {
  
  return (
    <div>
      <Navbar/>

        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/addproduct' element={<AddProduct/>}></Route>
          <Route path='/editproduct/:id' element={<EditProduct/>}></Route>
        </Routes>
    </div>
  )
}

export default App
