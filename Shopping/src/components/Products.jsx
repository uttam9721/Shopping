import React, { useContext } from "react";
import { Link } from "react-router-dom";
import ShopByCategory from './ShopByCategory';
import DataContext from "../context/DataContext";

const Products = ({ items }) => {
  const {addToCart}=useContext(DataContext);
  // console.log(addToCart);
  
  return (
   <>
   <ShopByCategory />
    <div className="container my-5">
      <div className="row d-flex justify-content-center">
        {items.map((product, idx) => (
          <div
            key={idx}
            className="col-lg-4 col-md-6 my-3 d-flex justify-content-center"
          >
            <div className="card product-cart" style={{ width: "18rem" }}>
              <Link to={`/product/${product.id}`} className="image-container">
                <img
                  src={product.imgSrc}
                  alt={product.title}
                  className="card-img-top"
                />
              </Link>
              <div className="card-body text-center">
                <h5 className="card-title">{product.title}</h5>
                <p className="product-price">{product.price}₹</p>
                <div className="button-container">
                  <button
                  onClick={()=>addToCart(product)}
                  className="btn add-to-cart">Add To Cart</button>

                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
   </>
  );
};

export default Products;
