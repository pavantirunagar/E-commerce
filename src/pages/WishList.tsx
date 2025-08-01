import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { removeFromWishlist } from '../slices/WishlistSlice';
import { useNavigate } from 'react-router-dom';

const Wishlist = () => {
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Your Wishlist ❤️</h2>
      {wishlistItems.length === 0 ? (
        <p className="text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <div key={item.id} className="border rounded-lg p-4 shadow hover:shadow-md transition">
              <img src={item.image} alt={item.title} className="w-full h-48 object-contain mb-2" />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-blue-600 font-bold">₹{item.price}</p>
              <div className="flex justify-between mt-3">
                <button
                  onClick={() => navigate(`/product/${item.id}`)} // assuming product page exists
                  className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded"
                >
                  Buy Now
                </button>
                <button
                  onClick={() => dispatch(removeFromWishlist(item.id))}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
