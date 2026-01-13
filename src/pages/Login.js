import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

// Accept 'setUser' from App.js
const Login = ({ setUser }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok && data.status === "Success") {
                // 1. Save to Local Storage (Keep user logged in on refresh)
                localStorage.setItem('username', data.user);
                
                // 2. UPDATE APP STATE (This updates the Navbar immediately)
                setUser(data.user);
                
                alert("Login Successful!");
                navigate('/menu');
            } else {
                alert(data.message || "Invalid Email or Password");
            }

        } catch (err) {
            console.error(err);
            alert("Unable to connect to server.");
        }
    };

    return (
        <div className="pt-32 flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                
                <input 
                    type="email" placeholder="Email" required
                    className="w-full p-2 mb-4 border rounded"
                    onChange={e => setEmail(e.target.value)} 
                />
                <input 
                    type="password" placeholder="Password" required
                    className="w-full p-2 mb-6 border rounded"
                    onChange={e => setPassword(e.target.value)} 
                />
                
                <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
                    Login
                </button>
                
                <p className="mt-4 text-center">
                    Don't have an account? <Link to="/register" className="text-blue-600 font-bold">Sign up</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;