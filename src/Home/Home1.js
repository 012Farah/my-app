import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Added missing import



export default function Home1() {
  const [products, setProducts] = useState([]);

  // Using async/await for consistency
  async function getProducts() {
    try {
      const response = await axios.get("https://dummyjson.com/products");
      setProducts(response.data.products); // Corrected key from API response
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }
  

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <section className="container-fluid" style={{ backgroundColor: '#FBEBB5' }}>
        <section className="container">
          <header className="row align-items-center justify-content-center fs-1 py-5">
            {products.length > 12 ? (
              <>
                <div className='col-sm-5'>
                  <h1 className='fw-bold'>{products[12].title}</h1>
                  <Link to="/shop" className="btn btn-outline-dark btn-subscribe mt-3">
                    Shop Now
                  </Link>
                </div>
                <div className='col-sm-6'>
                  <img className='w-100' src={products[12].thumbnail} alt="product thumbnail" />
                </div>
              </>
            ) : (
              <h2>Loading Products...</h2>
            )}
          </header>
        </section>
      </section>
      <section className="container-fluid" style={{ backgroundColor: '#FAF4F4' }}>

      </section>

      <section className='container py-5'>
        <div className='text-center'>
          <h2 className='fw-bold'>top picks for you</h2>
          <p className='text-secondry my-4'>lorem100
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vestibulum felis at arcu semper, ac dictum sem semper.</p>
        </div>
        <div className='row mt-5'>
          {products.slice(11, 15).map((product) =>
            <div className='col-sm-3'>
              <img className='w-100' src={product.thumbnail} alt="product thumbnail" />
              <h2 className='h5 text-secondary'>{product.title}</h2>
              <h5 className='fs-5 py-2'>RS.{product.price}</h5>
            </div>
          )}

        </div>
        <div className=' text-center' mt-5>
          <button className='btn btn-outline-dark btn-subscribe'> <Link to="/shop" className="btn">view all products</Link> </button>
        </div>

      </section>

      <section className="container-fluid" style={{ backgroundColor: '#FBEBB5' }}>
        <div className="row align-items-center">
          {products.length > 11 ? <><div className="col-md-8 text-end">
            <img src={products[11].thumbnail} className="w-100" alt="" />
          </div>
            <div className="col-md-4 text-centerff">
              <span className="h4 d-block">New Arrivals</span>
              <h1 className=" fw-bold my-3">{products[11].title}</h1>
              <button className="btn btn-outline-dark"><Link to="/shop" className="btn">View More</Link></button>
            </div></> : <p>Loading...</p>}
        </div>
      </section>

      <section className='card-sec'>
        <div className='container'>
          <h2 className='text-center fw-bold'>Our Blogs</h2>
          <p className='text-center fw'>Find a bright ideal to suit your taste with our great selection.</p>
        </div>
        <div className="card" style={{ width: '18rem' }}>
          <img
            src="\img\Rectangle 13 (1).png"
            className="card-img-top"
            alt="Sunset Over the Sea" />
          <div className="card-body">
            <p className="card-text">
              Going all-in with millennial design
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <a href="#" className="btn btn-dark" data-mdb-ripple-init>Read More</a>
            </div>

          </div>
        </div>

        <div className="card" style={{ width: '18rem' }}>
          <img
            src="\img\Rectangle 14 (1).png"
            className="card-img-top"
            alt="Sunset Over the Sea" />
          <div className="card-body">
            <p className="card-text">
              Going all-in with millennial design
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <a href="#" className="btn btn-dark" data-mdb-ripple-init>Read More</a>
            </div>
          </div>
        </div>
        <div className="card" style={{ width: '18rem' }}>
          <img
            src="\img\Rectangle 15.png"
            className="card-img-top"
            alt="Sunset Over the Sea" />
          <div className="card-body">
            <p className="card-text">
              Going all-in with millennial design
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <a href="#" className="btn btn-dark" data-mdb-ripple-init>Read More</a>
            </div>
          </div>
        </div>

      </section>


      <section>
        <div className='container-fluid' >
          <div className='row align-item-center' >
            <div className='col-md-13'>
              <img src="\img\Group 47.png" className="w-100" alt=''></img>
            </div>
          </div>
        </div>
      </section>


    </>
  )
}
