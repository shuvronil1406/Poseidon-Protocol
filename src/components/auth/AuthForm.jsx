// src/components/auth/AuthForm.jsx
import React, { useState } from 'react';
import Spinner from '../ui/Spinner';

const AuthForm = ({ isLogin, onSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const API_URL = 'http://localhost:5000/api/auth';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const endpoint = isLogin ? '/login' : '/signup';

        try {
            const response = await fetch(API_URL + endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'An error occurred.');
            }
            onSuccess(data.token);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-sm md:max-w-md lg:max-w-lg ">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-4 md:mb-6">
                {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl px-6 md:px-8 pt-4 md:pt-6 pb-6 md:pb-8 mb-4">
                <div className="mb-3 md:mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                        Username
                    </label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="shadow-sm appearance-none border rounded-lg w-full py-2 md:py-3 px-3 md:px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                        required
                    />
                </div>
                <div className="mb-4 md:mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="shadow-sm appearance-none border rounded-lg w-full py-2 md:py-3 px-3 md:px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
                        required
                    />
                </div>
                {error && <p className="text-red-500 text-xs md:text-sm italic mb-4 text-center">{error}</p>}
                <div className="flex items-center justify-center">
                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 md:py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 flex items-center justify-center text-sm md:text-base"
                        disabled={isLoading}
                    >
                        {isLoading ? <Spinner /> : (isLogin ? 'Log In' : 'Sign Up')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AuthForm;
