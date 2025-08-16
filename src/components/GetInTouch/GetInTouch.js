import React from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock, FaUser, FaEnvelope, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const GetInTouch = () => {
    const navigate = useNavigate(); // Initialize navigation


    return (
        <>

            <section className="text-center">
                <h1 className="display-4 fw-bold">Get In Touch With Us</h1>
                <p style={{ color: "gray" }}>  For More Information About Our Product & Services. Please Feel Free To Drop Us An Email.
                    <br></br> Our Staff Always Be There To Help You Out. Do Not Hesitate!.</p>
            </section>

            <Container className="mt-5 p-5 shadow-lg bg-white rounded border"  >
                <Row className="gx-5" >
                    {/* Left Side: Contact Info */}
                    <Col md={5} className="p-4 bg-light border-end" style={{ marginTop: "100px", }}>
                        <h3 className="mb-4 fw-bold">Get in Touch</h3>
                        <p>
                            <FaMapMarkerAlt className="me-2 text-dark" />
                            <strong>Address:</strong> 236 5th SE Avenue, New York NY10000, United States
                        </p>
                        <br></br>
                        <p>
                            <FaPhoneAlt className="me-2 text-dark" />
                            <strong>Phone:</strong> <br />
                            Mobile: +(84) 546-6789 <br />
                            Hotline: +(84) 456-6789
                        </p>
                        <br></br>
                        <p>
                            <FaClock className="me-2 text-dark" />
                            <strong>Working Time:</strong> <br />
                            Monday-Friday: 9:00 - 22:00 <br />
                            Saturday-Sunday: 9:00 - 21:00
                        </p>
                    </Col>

                    {/* Right Side: Contact Form */}
                    <Col md={7} className="p-4">
                        <h3 className="mb-4 fw-bold">Send Us a Message</h3>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Username</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text><FaUser /></InputGroup.Text>
                                    <Form.Control type="text" placeholder="Enter your name" />
                                </InputGroup>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text><FaEnvelope /></InputGroup.Text>
                                    <Form.Control type="email" placeholder="Enter your email" />
                                </InputGroup>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Subject</Form.Label>
                                <InputGroup>
                                    <InputGroup.Text><FaEdit /></InputGroup.Text>
                                    <Form.Control type="text" placeholder="Enter subject" />
                                </InputGroup>
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Message</Form.Label>
                                <Form.Control as="textarea" rows={4} placeholder="Write your message..." />
                            </Form.Group>

                            <Button
                                variant="dark"
                                type="button" // Change to button to prevent form submission
                                className="w-100 py-2 border-0 hover-effect"
                                onClick={() => navigate("/")} // Navigate to home
                            >
                                Submit
                            </Button>
                        </Form>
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

export default GetInTouch;
