// src/App.jsx
import React, { useState } from 'react';
import HomePage from './components/auth/HomePage';
import ChatLayout from './components/chat/ChatLayout';
// 
function App() {
    const [token, setToken] = useState(localStorage.getItem('authToken'));
// 
    const handleLogin = (newToken) => {
        localStorage.setItem('authToken', newToken);
        setToken(newToken);
    };
// 
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        setToken(null);
    };
// 
    return (
        <>
            {token ? (
                <ChatLayout token={token} onLogout={handleLogout} />
            ) : (
                <HomePage onLogin={handleLogin} />
            )}
        </>
    );
}
// 
export default App;









// src/App.jsx

// import React from 'react';
// import ChatLayout from './components/chat/ChatLayout';
// import './index.css'; // Make sure your main css is imported
// 
// function App() {
    // We are bypassing the login logic to directly render the chat.
    // The original token logic is commented out below for your reference.
// 
    // /*
    // const [token, setToken] = useState(localStorage.getItem('authToken'));
// 
    // const handleLogin = (newToken) => {
        // localStorage.setItem('authToken', newToken);
        // setToken(newToken);
    // };
// 
    // const handleLogout = () => {
        // localStorage.removeItem('authToken');
        // setToken(null);
    // };
    // */
// 
    // A mock logout function for the button to work.
    // const handleMockLogout = () => {
        // alert("Logout functionality is disabled in mock mode.");
    // };
// 
    // return (
        // We removed the token check and are rendering ChatLayout directly.
        // We pass a dummy token and the mock logout function.
        // <ChatLayout token="mock-token" onLogout={handleMockLogout} />
    // );
// }
// 
// export default App;