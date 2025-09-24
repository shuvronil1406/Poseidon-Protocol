// src/components/chat/ChatWindow.jsx
import React, { useState, useEffect, useRef } from 'react';
import { SendIcon, MenuIcon } from '../icons/Icons';

const ChatWindow = ({ chat, onSendMessage, isLoading, onToggleSidebar, sidebarOpen }) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() => {
        scrollToBottom()
    }, [chat?.messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (newMessage.trim()) {
            onSendMessage(newMessage);
            setNewMessage('');
        }
    };

    if (!chat) {
        return (
            <div className="flex-1 flex flex-col bg-gray-100">
                {/* Mobile header */}
                <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center">
                    <button
                        onClick={onToggleSidebar}
                        className="p-2 rounded-md hover:bg-gray-100"
                    >
                        <MenuIcon />
                    </button>
                    <h1 className="ml-3 text-lg font-semibold">AI Chat</h1>
                </div>
                
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center text-gray-500 px-4">
                        <h2 className="text-xl md:text-2xl font-semibold mb-2">Start a conversation</h2>
                        <p className="text-sm md:text-base">Select a chat from the sidebar or start a new one.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-gray-100">
            {/* Mobile header */}
            <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 rounded-md hover:bg-gray-100"
                >
                    <MenuIcon />
                </button>
                <h1 className="ml-3 text-lg font-semibold truncate">{chat.title || 'Chat'}</h1>
            </div>

            {/* Messages container */}
            <div className="flex-grow p-3 md:p-6 overflow-y-auto">
                <div className="max-w-full md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
                    {chat.messages.map((msg, index) => (
                        <div key={index} className={`flex mb-3 md:mb-4 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`rounded-2xl py-2 md:py-3 px-3 md:px-4 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl text-sm md:text-base ${
                                msg.role === 'user' 
                                    ? 'bg-blue-600 text-white' 
                                    : 'bg-white text-gray-800 shadow-sm'
                            }`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start mb-3 md:mb-4">
                            <div className="rounded-2xl py-2 md:py-3 px-3 md:px-4 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg bg-white text-gray-800 shadow-sm animate-pulse text-sm md:text-base">
                                Thinking...
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input area */}
            <div className="bg-white border-t border-gray-200 p-3 md:p-4">
                <div className="max-w-full md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto">
                    <form onSubmit={handleSend} className="flex items-center space-x-2 md:space-x-3">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type your message here..."
                            className="flex-1 border-gray-300 text-black rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 md:p-3 text-sm md:text-base"
                            disabled={isLoading}
                        />
                        <button 
                            type="submit" 
                            className="bg-blue-600 text-white p-2 md:p-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 flex-shrink-0" 
                            disabled={isLoading}
                        >
                            <SendIcon />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;
