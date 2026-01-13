import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });

            if (res.ok) {
                alert("Registration Successful! You can now Login.");
                navigate('/login');
            } else {
                alert("Registration Failed. This email might already exist.");
            }
        } catch (err) {
            alert("Error connecting to server.");
        }
    };

    return (
        <div className="pt-32 flex justify-center items-center h-screen bg-gray-100">
            <form onSubmit={handleRegister} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
                
                <input type="text" placeholder="Username" required className="w-full p-2 mb-4 border rounded"
                    onChange={e => setUsername(e.target.value)} />
                
                <input type="email" placeholder="Email" required className="w-full p-2 mb-4 border rounded"
                    onChange={e => setEmail(e.target.value)} />
                
                <input type="password" placeholder="Password" required className="w-full p-2 mb-6 border rounded"
                    onChange={e => setPassword(e.target.value)} />
                
                <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
                    Register
                </button>
                
                <p className="mt-4 text-center">
                    Already have an account? <Link to="/login" className="text-blue-600 font-bold">Login</Link>
                </p>
            </form>
        </div>
    );
};
export default Register;