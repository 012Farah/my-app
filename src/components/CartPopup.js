// src/components/CartPopup.js
import React from 'react';

const CartPopup = ({ cartItems, onClose }) => {
  return (
    <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-5 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Cart Items</h2>
        
        {cartItems.length > 0 ? (
          cartItems.map((item, index) => (
            <div key={index} className="mb-2 border-b pb-2">
              <p className="font-semibold">{item.title}</p>
              <p>Price: ${item.price}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
          ))
        ) : (
          <p>No items in cart</p>
        )}

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600">Close</button>
          <button className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600">Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default CartPopup;



    <div className="d-flex">
          {[...Array(fullStars)].map((_, index) => (
            <FontAwesomeIcon key={`full-${index}`} icon={faStar} className="text-warning px-1" />
          ))}
          {[...Array(halfStars)].map((_, index) => (
            <FontAwesomeIcon key={`half-${index}`} icon={faStarHalfAlt} className="text-warning px-1" />
          ))}
          {[...Array(emptyStars)].map((_, index) => (
            <FontAwesomeIcon key={`empty-${index}`} icon={faStar} className="text-secondary px-1" />
          ))}
        </div>



import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faStarHalfAlt } from "@fortawesome/free-solid-svg-icons";
