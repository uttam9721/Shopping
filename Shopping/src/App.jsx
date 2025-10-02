import {Routes,Route} from 'react-router'
import React from 'react'
import Navbar from './components/Navbar'
import Cart from './pages/Cart'
import All_Product from './components/All_Product'
import ProductDetails from './pages/ProductDetails'
import ProductByCategory from './pages/ProductByCategory'
import Search_Product from './pages/Search_Product'
import Trending_Slider from './components/Trending_Slider'
const App = () => {
  return (
    <>
    <Navbar />
     <Routes>
      <Route path='/' element={<All_Product/>} />
      <Route path='/cart' element={<Cart/>} />
      <Route path='/product/:id' element={<ProductDetails/>} />
      <Route path='/product/category/:cat' element={<ProductByCategory/>} />
      <Route path='/search/:term' element={<Search_Product/>} />
      </Routes> 
      {/* <Trending_Slider /> */}
    </>
  )
}

export default App
