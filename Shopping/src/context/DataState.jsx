import React, { useState } from 'react'
import DataContext from './DataContext'
import { items } from './Data'
const DataState = (props) => {
    const [cart,setCart]=useState([]);
    const [product,setProduct]=useState(items)
  return (
   <DataContext.Provider value={{
    cart,
    setCart,
    product,
    setProduct,
   }}>
{props.children}
   </DataContext.Provider>
  )
}

export default DataState
