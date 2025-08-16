import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Shop = () => {
  const [products, setProducts] = useState([]);
  const [filterProducts, setFilterProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get('https://dummyjson.com/products')
      .then((res) => {
        setProducts(res.data.products);
        setFilterProducts(res.data.products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const updateProducts = () => {
    let updatedProducts = products.filter(product =>
      product.title.toLowerCase().includes(searchInput.toLowerCase())
    );

    if (sortOption === 'nameAsc') {
      updatedProducts.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === 'nameDesc') {
      updatedProducts.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortOption === 'priceAsc') {
      updatedProducts.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'priceDesc') {
      updatedProducts.sort((a, b) => b.price - a.price);
    }

    setFilterProducts(updatedProducts);
  };

  useEffect(() => {
    updateProducts();
  }, [searchInput, sortOption]);

  return (
    <>
      <section>
        <div className='img-sec'>
          <img className='img1' src="/img/Group 55.png" alt="Shop Banner" />
          <button className='imgbtn'>
            <Link to="/" className="imglink">HOME</Link>
          </button>
        </div>
      </section>

      <div className='productsmain'>
        {/* Search and Sort */}
        <div className='filterandsearch'>
          <div className='filterdiv'>
            <i className="fa-solid fa-sliders"></i>
            <select
              id="sortSelect"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="">Filter</option>
              <option value="nameAsc">Name Ascending</option>
              <option value="nameDesc">Name Descending</option>
              <option value="priceAsc">Price Ascending</option>
              <option value="priceDesc">Price Descending</option>
            </select>
          </div>

          <div className='searchdiv'>
            <p>Shown Products:</p>
            <p className='counter'>{filterProducts.length}</p>
            <input
              type="text"
              id="searchInput"
              placeholder="Search products"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="loading-indicator text-center py-5">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : (
          <div className="row">
            {filterProducts.length > 0 ? (
              filterProducts.slice(0, 16).map((product) => (
                <div key={product.id} className="col-3 py-5 text-center">
                  <img src={product.thumbnail} alt={product.title} />
                  <h2 className='h5 text-secondary'>{product.title}</h2>
                  <p className='fs-5'>Category: {product.category}</p>
                  <p className='fs-5'>Rate: {product.rating} <i className="fa-regular fa-star"></i></p>
                  <p className='fs-5 py-1'>Price: ${product.price}</p>
                  <button type="button" class="btn btn-dark btn-rounded" data-mdb-ripple-init>
                    <Link to={`/components/ProductDetail/${product.id}`} style={{ textDecoration: "none", color: "white" }}>view product</Link>
                  </button>


                </div>
              ))
            ) : (
              <p className="text-center">No products found.</p>
            )}
          </div>
        )}
      </div>

      <nav aria-label="Page navigation">
        <ul className="pagination pagination-lg justify-content-center">
          <li className="page-item active" aria-current="page">
            <span className="page-link" style={{ backgroundColor: 'black', color: 'white' }}>
              1
              <span className="visually-hidden">(current)</span>
            </span>
          </li>
          <li className="page-item">
            <a className="page-link" href="#" style={{ backgroundColor: 'white', color: 'black' }}>
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#" style={{ backgroundColor: 'white', color: 'black' }}>
              3
            </a>
          </li>
        </ul>
      </nav>

      <div className="last-sec-shop">
        <div className="last-sec-cont">
          <h2>Free Delivery</h2>
          <p>For all orders over $50, consectetur adipiscing elit.</p>
        </div>

        <div className="last-sec-cont">
          <h2>90 Days Return</h2>
          <p>If goods have problems, consectetur adipiscing elit.</p>
        </div>

        <div className="last-sec-cont">
          <h2>Secure Payment</h2>
          <p>100% secure payment, consectetur adipiscing elit.</p>
        </div>
      </div>

    </>
  );
};
