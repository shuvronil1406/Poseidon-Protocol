import React, { useState } from 'react';
import AuthForm from './AuthForm';

const HomePage = ({ onLogin }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center  bg-opacity-20 backdrop-blur-sm">
      {/* Centered login/signup card */}
      <div className="bg-white shadow-2xl p-6 sm:p-8 w-full max-w-md text-center lg:rounded-2xl z-10">
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Poseidon Protocol
        </h1>
        <p className="text-gray-600 text-sm sm:text-base mb-6">
          Your intelligent conversation partner.
        </p>

        {/* Subtitle (Login / Signup) */}
        {/* <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4"> */}
          {/* {isLoginView ? 'Welcome Back' : 'Create Account'} */}
        {/* </h2> */}

        {/* Auth Form */}
        <AuthForm isLogin={isLoginView} onSuccess={onLogin} />

        {/* Toggle Login / Signup */}
        <p className="mt-4 text-sm sm:text-base text-gray-500">
          {isLoginView ? "Don't have an account?" : "Already have an account?"}
          <button
            onClick={() => setIsLoginView(!isLoginView)}
            className="ml-2 inline-block px-3 py-1 rounded-md bg-transparent text-blue-600 font-semibold hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            {isLoginView ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default HomePage;
