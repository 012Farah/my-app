import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        // Get stored user data
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (storedUser && storedUser.email === email && storedUser.password === password) {
            alert("Login successful!");
            navigate("/get-in-touch"); // Redirect after login
        } else {
            alert("Invalid email or password.");
        }
    };

    return (
        <div className="p-5 bg-light d-flex flex-column justify-content-center border-end">
            <h3 className="mb-4 text-center">Login</h3>
            <Form onSubmit={handleLogin}>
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
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </InputGroup>
                </Form.Group>
                <Button variant="dark" type="submit" className="w-100 py-2 border-0">
                    Login
                </Button>
            </Form>
        </div>
    );
};

export default Login;
