import React from 'react';
import { useParams } from 'react-router';
import { items } from '../context/Data';

const ProductDetails = () => {
  const { id } = useParams();
  const filterData = items.filter((e) => e.id === Number(id));

  if (filterData.length === 0) return <p>Product not found</p>;

  return (
    <div className="d-flex justify-content-center align-items-center py-5 bg-dark text-light min-vh-100">
      <div
        style={{
          width: '900px',
          height: '300px',
          backgroundColor: '#2c2c2c',
          borderRadius: '10px',
          overflow: 'hidden',
          display: 'flex',
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
        }}
      >
        {filterData.map((item, idx) => (
          <React.Fragment key={idx}>
            <div style={{ flex: '1' }}>
              <img
                src={item.imgSrc}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>

            {/* Right - Details */}
            <div
              style={{
                flex: '2',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p><strong>Category:</strong> {item.category}</p>
                <p className="text-muted mb-1 white">Our Team try to deliver as soon as possible</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p className="fw-bold fs-4 text-warning mb-0">₹{item.price}</p>
                <button className="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;
