import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";

const Register = () => {
    const navigate = useNavigate();
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = (e) => {
        e.preventDefault();

        // Save user data to local storage
        const userData = { fullName, email, password };
        localStorage.setItem("user", JSON.stringify(userData));

        alert("Registration successful! You can now log in.");
        navigate("/"); // Redirect to login page
    };

    return (
        <div className="p-5 d-flex flex-column justify-content-center">
            <h3 className="mb-4 text-center">Register</h3>
            <Form onSubmit={handleRegister}>
                <Form.Group className="mb-4">
                    <Form.Label>Full Name</Form.Label>
                    <InputGroup>
                        <InputGroup.Text><FaUser /></InputGroup.Text>
                        <Form.Control
                            type="text"
                            placeholder="Enter full name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </InputGroup>
                </Form.Group>
                <Form.Group className="mb-4">
                    <Form.Label>Email</Form.Label>
                    <InputGroup>
                        <InputGroup.Text><FaEnvelope /></InputGroup.Text>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </InputGroup>
                </Form.Group>
                <Form.Group className="mb-4">
                    <Form.Label>Password</Form.Label>
                    <InputGroup>
                        <InputGroup.Text><FaLock /></InputGroup.Text>
                        <Form.Control
                            type="password"
                            placeholder="Create password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </InputGroup>
                </Form.Group>
                <Button variant="dark" type="submit" className="w-100 py-2 border-0">
                    Register
                </Button>
            </Form>
        </div>
    );
};

export default Register;
