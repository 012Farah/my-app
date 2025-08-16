// import React from "react";
// import { Form, Button, Container, Row, Col, InputGroup } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";


// const LoginRegister = () => {
//     const navigate = useNavigate();

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         navigate("/get-in-touch");
//     };



//     return (

//         <>

//             <Container fluid className="mt-5 p-5 shadow-lg bg-white rounded border">
//                 <Row className="gx-0">
//                     {/* Login Form */}
//                     <Col md={6} className="p-5 bg-light d-flex flex-column justify-content-center border-end">
//                         <h3 className="mb-4 text-center">Login</h3>
//                         <Form onSubmit={handleSubmit}>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Email</Form.Label>
//                                 <InputGroup>
//                                     <InputGroup.Text><FaEnvelope /></InputGroup.Text>
//                                     <Form.Control type="email" placeholder="Enter email" required />
//                                 </InputGroup>
//                             </Form.Group>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Password</Form.Label>
//                                 <InputGroup>
//                                     <InputGroup.Text><FaLock /></InputGroup.Text>
//                                     <Form.Control type="password" placeholder="Enter password" required />
//                                 </InputGroup>
//                             </Form.Group>
//                             <Button
//                                 variant="dark"
//                                 type="submit"
//                                 className="w-100 py-2 border-0 hover-effect"
//                                 onClick={() => navigate("/get-in-touch")}
//                             >
//                                 Login
//                             </Button>
//                         </Form>
//                     </Col>

//                     {/* Register Form */}
//                     <Col md={6} className="p-5 d-flex flex-column justify-content-center">
//                         <h3 className="mb-4 text-center">Register</h3>
//                         <Form onSubmit={handleSubmit}>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Full Name</Form.Label>
//                                 <InputGroup>
//                                     <InputGroup.Text><FaUser /></InputGroup.Text>
//                                     <Form.Control type="text" placeholder="Enter full name" required />
//                                 </InputGroup>
//                             </Form.Group>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Email</Form.Label>
//                                 <InputGroup>
//                                     <InputGroup.Text><FaEnvelope /></InputGroup.Text>
//                                     <Form.Control type="email" placeholder="Enter email" required />
//                                 </InputGroup>
//                             </Form.Group>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Password</Form.Label>
//                                 <InputGroup>
//                                     <InputGroup.Text><FaLock /></InputGroup.Text>
//                                     <Form.Control type="password" placeholder="Create password" required />
//                                 </InputGroup>
//                             </Form.Group>
//                             <Button
//                                 variant="dark"
//                                 type="submit"
//                                 className="w-100 py-2 border-0 hover-effect"
//                                 onClick={() => navigate("/get-in-touch")}

//                             >
//                                 Register
//                             </Button>
//                         </Form>
//                     </Col>
//                 </Row>
//             </Container>

//             <section>
//                 <div className="last-sec-shop">
//                     <div className="last-sec-cont">
//                         <h2>Free Delivery</h2>
//                         <p>For all orders over $50, consectetur adipiscing elit.</p>
//                     </div>

//                     <div className="last-sec-cont">
//                         <h2>90 Days Return</h2>
//                         <p>If goods have problems, consectetur adipiscing elit.</p>
//                     </div>

//                     <div className="last-sec-cont">
//                         <h2>Secure Payment</h2>
//                         <p>100% secure payment, consectetur adipiscing elit.</p>
//                     </div>
//                 </div>

//             </section>

//         </>


//     );
// };


// export { LoginRegister };



import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Login from "./Login";
import Register from "./Register";

const LoginRegister = () => {
    return (
        <>
            <Container fluid className="mt-5 p-5 shadow-lg bg-white rounded border">
                <Row className="gx-0">
                    <Col md={6}>
                        <Login />
                    </Col>
                    <Col md={6}>
                        <Register />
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

export default LoginRegister;

