import React, { useContext } from 'react';
import DataContext from '../context/DataContext';

const Cart = () => {
  const { cart } = useContext(DataContext);

  return (
    <div className="bg-dark text-light min-vh-100 py-5">
      <div className="container">
        {cart.map((item, idx) => (
          <div
            key={idx}
            className="card mb-4 bg-secondary text-light shadow"
          >
            <div className="row g-0 align-items-center">
              {/* Image Section */}
              <div className="col-md-4 d-flex justify-content-center align-items-center">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="img-fluid rounded"
                  style={{ width: '250px', height: '250px', objectFit: 'cover' }}
                />
              </div>

              {/* Content Section */}
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text mb-1">{item.description}</p>
                  <p className="card-text mb-1"><strong>Category:</strong> {item.category}</p>

                  {/* Price Section */}
                  <div className="d-flex align-items-center mb-2">
                    <h5 className="text-warning mb-0 me-2">₹{item.price}</h5>
                    <span className="badge bg-success">23% Off</span>
                  </div>

                  {/* Delivery Info */}
                  <p className="text-muted mb-1">Our Team try to deliver as soon as possible</p>

                  {/* Actions */}
                  <div className="d-flex gap-3 mt-3">
                    <button className="btn btn-primary">Buy Now</button>
                    <button className="btn btn-outline-light">Save for Later</button>
                    <button className="btn btn-outline-danger">Remove</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;
