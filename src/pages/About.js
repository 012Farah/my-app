import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const About = () => {
  return (
    <>
    <div className="container mt-5">
      <div className="row">
        {/* Left Section */}
        <div className="col-md-8">
          <h1>About Us</h1>
          <p>
            Welcome to our website! We are passionate about delivering great products and content to our users.
          </p>
          <img
            src="img/Rectangle 68.png"
            alt="About Us"
            className="img-fluid rounded"
          />
          <h1>Going all-in with millennial design</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus mauris vitae ultricies leo integer malesuada nunc...</p>

          <img
            src="img/Rectangle 68 (1).png"
            alt="About Us"
            className="img-fluid rounded"
          />
          <h1>Exploring new ways of decorating</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...</p>

          <img
            src="img/Rectangle 68 (3).png"
            alt="About Us"
            className="img-fluid rounded"
          />
          <h1>Handmade pieces that took time to make</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...</p>
        </div>

        {/* Right Section - Recent Posts */}
        <div className="col-md-4">
          <h2 className="mb-4">Recent Posts</h2>
          <div className="d-flex align-items-center mb-4">
            <img
              src="img/Rectangle 69.png"
              alt="Recent Post"
              className="img-fluid rounded me-3"
              style={{ width: '150px' }}
            />
            <div>
              <h5>Handmade pieces that took time to make</h5>
              <p>12/7/2024</p>
            </div>
          </div>

          <div className="d-flex align-items-center mb-4">
            <img
              src="img/Rectangle 69 (1).png"
              alt="Recent Post"
              className="img-fluid rounded me-3"
              style={{ width: '150px' }}
            />
            <div>
              <h5>Handmade pieces that took time to make</h5>
              <p>12/7/2024</p>
            </div>
          </div>

          <div className="d-flex align-items-center mb-4">
            <img
              src="img/Rectangle 69 (2).png"
              alt="Recent Post"
              className="img-fluid rounded me-3"
              style={{ width: '150px' }}
            />
            <div>
              <h5>Handmade pieces that took time to make</h5>
              <p>12/7/2024</p>
            </div>
          </div>

    <div className="d-flex align-items-center mb-4">
            <img
              src="img/Rectangle 69 (3).png"
              alt="Recent Post"
              className="img-fluid rounded me-3"
              style={{ width: '150px' }}
            />
            <div>
              <h5>Handmade pieces that took time to make</h5>
              <p>12/7/2024</p>
            </div>
          </div>

          <div className="d-flex align-items-center mb-4">
            <img
              src="img/Rectangle 69 (4).png"
              alt="Recent Post"
              className="img-fluid rounded me-3"
              style={{ width: '150px' }}
            />
            <div>
              <h5>Handmade pieces that took time to make</h5>
              <p>12/7/2024</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>

<section>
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

</section>
</>
  );
};

export default About;
