// src/components/chat/ChatLayout.jsx
import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatWindow from './ChatWindow';
// 
const ChatLayout = ({ token, onLogout }) => {
    const [chats, setChats] = useState([]);
    const [currentChat, setCurrentChat] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const API_URL = 'http://localhost:5000/api/chats';
// 
    // Fetch chat list on component mount
    useEffect(() => {
        const fetchChats = async () => {
            try {
                const response = await fetch(API_URL, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) throw new Error('Failed to fetch chats.');
                const data = await response.json();
                setChats(data);
            } catch (error) {
                console.error(error.message);
                if (error.response?.status === 401) onLogout();
            }
        };
        fetchChats();
    }, [token, onLogout]);
    // 
    const handleSelectChat = async (chatId) => {
        const selected = chats.find(c => c._id === chatId);
        if (selected && selected.messages) {
            setCurrentChat(selected);
        } else {
            console.log("Full chat details would be fetched here for ID:", chatId)
            setCurrentChat({ _id: chatId, messages: [] });
        }
        // Close sidebar on mobile after selecting a chat
        setSidebarOpen(false);
    };
    // 
    const handleNewChat = () => {
        setCurrentChat(null);
        setSidebarOpen(false);
    };
// 
    const handleSendMessage = async (message) => {
        setIsLoading(true);
        try {
            let response;
            let updatedChatData;
            // 
            if (!currentChat) {
                response = await fetch(API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ message })
                });
                if (!response.ok) throw new Error('Failed to create chat.');
                updatedChatData = await response.json();
                setChats(prev => [{ _id: updatedChatData._id, title: updatedChatData.title }, ...prev]);
            } else {
                setCurrentChat(prev => ({
                    ...prev,
                    messages: [...prev.messages, { role: 'user', content: message }]
                }));
                // 
                response = await fetch(`${API_URL}/${currentChat._id}/messages`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ message })
                });
                if (!response.ok) throw new Error('Failed to send message.');
                updatedChatData = await response.json();
            }
            setCurrentChat(updatedChatData);
        } catch (error) {
            console.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };
// 
    return (
        <div className="h-screen w-screen flex font-sans overflow-hidden ">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
            // 
            {/* Sidebar */}
            <div className={`
                fixed md:relative z-50 md:z-auto
                transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                w-64 md:w-64 lg:w-72 xl:w-80
            `}>
                <Sidebar
                    chats={chats}
                    onSelectChat={handleSelectChat}
                    onNewChat={handleNewChat}
                    onLogout={onLogout}
                    currentChatId={currentChat?._id}
                />
            </div>
            // 
            {/* Chat Window */}
            <div className="flex-1 flex flex-col min-w-0">
                <ChatWindow
                    chat={currentChat}
                    onSendMessage={handleSendMessage}
                    isLoading={isLoading}
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    sidebarOpen={sidebarOpen}
                />
            </div>
        </div>
    );
};
// 
export default ChatLayout;



// src/components/chat/ChatLayout.jsx

// import React, { useState } from 'react';
// import Sidebar from './Sidebar';
// import ChatWindow from './ChatWindow';
// 
// --- MOCK DATA ---
// We create some sample chats and messages here.
// const mockChats = [
    // {
        // _id: '1',
        // title: 'Welcome Chat',
        // messages: [
            // { role: 'assistant', content: 'Hello! How can I help you today? This is a mock environment.' }
        // ]
    // },
    // {
        // _id: '2',
        // title: 'Project Ideas',
        // messages: [
            // { role: 'user', content: 'What are some fun React projects?' },
            // { role: 'assistant', content: 'You could build a to-do list, a weather app, or a recipe finder!' }
        // ]
    // },
    // {
        // _id: '3',
        // title: 'Tailwind CSS Tips',
        // messages: [
            // { role: 'user', content: 'How do I center a div?' },
            // { role: 'assistant', content: 'You can use `flex`, `items-center`, and `justify-center` on the parent container.' }
        // ]
    // }
// ];
// --- END MOCK DATA ---
// 
// 
// const ChatLayout = ({ onLogout }) => {
    // Initialize state with our mock data
    // const [chats, setChats] = useState(mockChats);
    // const [currentChat, setCurrentChat] = useState(mockChats[0]); // Start with the first chat open
    // const [isLoading, setIsLoading] = useState(false);
    // const [sidebarOpen, setSidebarOpen] = useState(false);
// 
    // We don't need useEffect to fetch chats anymore since they are hardcoded.
// 
    // const handleSelectChat = (chatId) => {
        // const selected = chats.find(c => c._id === chatId);
        // setCurrentChat(selected);
        // setSidebarOpen(false); // Close sidebar on mobile after selecting a chat
    // };
    // 
    // const handleNewChat = () => {
        // setCurrentChat(null); // Set current chat to null to show the "Start a conversation" screen
        // setSidebarOpen(false);
    // };
// 
    // const handleSendMessage = (message) => {
        // let chatToUpdate = currentChat;
// 
        // If this is the first message of a new chat
        // if (!chatToUpdate) {
            // const newChat = {
                // _id: Date.now().toString(), // Use a timestamp for a unique ID
                // title: message.length > 25 ? message.substring(0, 25) + '...' : message,
                // messages: [],
            // };
            // setChats(prev => [newChat, ...prev]);
            // chatToUpdate = newChat;
            // setCurrentChat(newChat); // Make the new chat active
        // }
// 
        // Add the user's message optimistically
        // const userMessage = { role: 'user', content: message };
        // const updatedMessages = [...chatToUpdate.messages, userMessage];
        // 
        // const updatedChatWithUserMessage = { ...chatToUpdate, messages: updatedMessages };
// 
        // Update the UI for both the current view and the master list
        // setCurrentChat(updatedChatWithUserMessage);
        // setChats(prevChats => prevChats.map(c => c._id === chatToUpdate._id ? updatedChatWithUserMessage : c));
// 
        // setIsLoading(true);
// 
        // Simulate a bot response after a short delay
        // setTimeout(() => {
            // const botMessage = { role: 'assistant', content: "This is a simulated response. The backend is not connected." };
            // const finalMessages = [...updatedMessages, botMessage];
            // const finalChat = { ...updatedChatWithUserMessage, messages: finalMessages };
// 
            // setCurrentChat(finalChat);
            // setChats(prevChats => prevChats.map(c => c._id === finalChat._id ? finalChat : c));
            // setIsLoading(false);
        // }, 1500); // 1.5-second delay to seem realistic
    // };
// 
    // return (
        // <div className="h-screen w-screen flex font-sans overflow-hidden">
            // {/* Mobile overlay */}
            // {sidebarOpen && (
                // <div 
                    // className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
                    // onClick={() => setSidebarOpen(false)}
                // />
            // )}
            
            // {/* Sidebar */}
            // <div className={`
                // fixed md:relative z-50 md:z-auto
                // transform transition-transform duration-300 ease-in-out
                // ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                // w-64 h-full
            // `}>
                // <Sidebar
                    // chats={chats}
                    // onSelectChat={handleSelectChat}
                    // onNewChat={handleNewChat}
                    // onLogout={onLogout}
                    // currentChatId={currentChat?._id}
                // />
            // </div>
            
            // {/* Chat Window */}
            // <div className="flex-1 flex flex-col min-w-0">
                // <ChatWindow
                    // chat={currentChat}
                    // onSendMessage={handleSendMessage}
                    // isLoading={isLoading}
                    // onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                // />
            // </div>
        // </div>
    // );
// };
// 
// export default ChatLayout;