import React, { useContext } from 'react'
import {
  FaMobileAlt,
  FaLaptop,
  FaTabletAlt,
  FaClock,
  FaThLarge,
  FaRubleSign,
} from "react-icons/fa"
import DataContext from '../context/DataContext'
import { items } from '../context/Data'

const categories=[
  {name:"All Products", icons:<FaThLarge/>},
  {name:"Mobiles", icons:<FaMobileAlt/>},
  {name:"Laptop", icons:<FaLaptop/>},
  {name:"Tablet", icons:<FaTabletAlt/>},
  {name:"Clock", icons:<FaClock/>}
]
const ShopByCategory = () => {
 const {setProducts}=useContext(DataContext)
  return (
    <div>
      
    </div>
  )
}

export default ShopByCategory
