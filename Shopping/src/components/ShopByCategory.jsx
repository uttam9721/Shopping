

import React, { useContext, useState } from 'react'
import {
  FaMobileAlt,
  FaLaptop,
  FaTabletAlt,
  FaClock,
  FaThLarge,
  FaRupeeSign,
} from "react-icons/fa"
import DataContext from '../context/DataContext'
import { items } from '../context/Data'

const categories = [
  { name: "All Products", icons: <FaThLarge /> },
  { name: "Mobiles", icons: <FaMobileAlt /> },
  { name: "Laptop", icons: <FaLaptop /> },
  { name: "Tablet", icons: <FaTabletAlt /> },
  { name: "Clock", icons: <FaClock /> }
]

const priceRanges = [30000, 40000, 50000, 60000, 70000, 80000];

const ShopByCategory = () => {
  const { setProducts } = useContext(DataContext)
  const [selectedPrice, setSelectedPrice] = useState(80000);

  const filterByCategory=(cat)=>{
    setProducts(items.filter(pro=>pro.category.toLowerCase()===cat.toLowerCase()))
  }

  return (
    <>
      <div className="container bg-dark text-light my-4 p-4 rounded">
        <h3 className="text-center mb-3">Filter Product</h3>

        {/* Categories */}
        <div className="d-flex flex-wrap gap-3 mb-4 justify-content-center align-items-center">
          {categories.map((category, index) => {
            return (
              <div
                key={index}
                className="d-flex align-items-center gap-2 px-3 py-2 rounded bg-secondary text-light fw-bold"
                style={{ cursor: 'pointer' }}
                onClick={()=>filterByCategory(category.name)}
              >
                {category.icons} <span>{category.name}</span>
              </div>
            )
          })}
        </div>

        {/* Price Ranges */}
        <div className="d-flex flex-wrap justify-content-center gap-3">
          {priceRanges.map((value) => {
            return (
              <span
                key={value}
                // onClick={() => setSelectedPrice(value)}
                className={`badge p-3 fw-bold ${selectedPrice === value ? 'bg-warning text-dark' : 'bg-light text-dark'}`}
                style={{ cursor: 'pointer', fontSize:'1rem' }}
              >
               <FaRupeeSign /> {value}
              </span>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default ShopByCategory
