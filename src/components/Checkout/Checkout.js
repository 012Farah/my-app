import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const CheckoutPage = () => {
    const [billingDetails, setBillingDetails] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        country: "",
    });

    const handleChange = (e) => {
        setBillingDetails({ ...billingDetails, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Billing Details:", billingDetails);
    };

    return (
        <>

            <Container className="mt-5">
                <Row className="justify-content-center">
                    {/* Left Section - Billing Details */}
                    <Col md={7}>
                        <Card className="p-4 shadow-lg border-0 rounded-3">
                            <h3 className="mb-4 fw-bold text-dark">Billing Details</h3>
                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-semibold">First Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter first name"
                                                name="firstName"
                                                value={billingDetails.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="fw-semibold">Last Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter last name"
                                                name="lastName"
                                                value={billingDetails.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>


                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Email Address</Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter email"
                                        name="email"
                                        value={billingDetails.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Address</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter address"
                                        name="address"
                                        value={billingDetails.address}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Company Name (Optional)</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter company name"
                                        name="companyName"
                                        value={billingDetails.companyName}
                                        onChange={handleChange}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Country / Region</Form.Label>
                                    <Form.Select
                                        name="country"
                                        value={billingDetails.country}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select...</option>
                                        <option value="USA">United States</option>
                                        <option value="Canada">Canada</option>
                                        <option value="UK">United Kingdom</option>
                                        <option value="Australia">Australia</option>
                                    </Form.Select>
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Town / City</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter town/city"
                                        name="city"
                                        value={billingDetails.city}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Province</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter province/state"
                                        name="province"
                                        value={billingDetails.province}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label className="fw-semibold">Phone</Form.Label>
                                    <Form.Control
                                        type="tel"
                                        placeholder="Enter phone number"
                                        name="phone"
                                        value={billingDetails.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>


                                <Link to="/LoginRegister" className="w-100">
                                    <Button variant="dark" type="button" className="w-100 py-2 fw-bold rounded-pill">
                                        Proceed to Payment
                                    </Button>
                                </Link>

                            </Form>
                        </Card>
                    </Col>

                    {/* Right Section - Order Summary */}
                    <Col md={5}>
                        <Card className="p-4 shadow-lg border-0 rounded-3">
                            <h3 className="mb-4 fw-bold text-dark">Order Summary</h3>
                            <ul className="list-group mb-3">
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Product 1</span>
                                    <strong>$20</strong>
                                </li>
                                <li className="list-group-item d-flex justify-content-between">
                                    <span>Product 2</span>
                                    <strong>$15</strong>
                                </li>
                                <li className="list-group-item d-flex justify-content-between bg-light fw-bold">
                                    <span>Total</span>
                                    <strong>$35</strong>
                                </li>
                            </ul>

                            <h5 className="fw-bold">Payment  Method</h5>
                            <Form>
                                <div className="d-flex flex-column gap-2">
                                    <Form.Check
                                        type="radio"
                                        label="Credit Card"
                                        name="payment"
                                        className="fw-semibold"
                                    />
                                    <Form.Check
                                        type="radio"
                                        label="PayPal"
                                        name="payment"
                                        className="fw-semibold"
                                    />
                                    <Form.Check
                                        type="radio"
                                        label="Cash on Delivery"
                                        name="payment"
                                        className="fw-semibold"
                                    />
                                </div>
                            </Form>
                        </Card>


                    </Col>
                </Row>
            </Container>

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

export default CheckoutPage;






// export default checkout