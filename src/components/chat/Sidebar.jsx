// src/components/chat/Sidebar.jsx
import React from 'react';
import { PlusIcon, LogoutIcon } from '../icons/Icons';

const Sidebar = ({ chats, onSelectChat, onNewChat, onLogout, currentChatId }) => {
    return (
        <div className="bg-gray-800 text-white w-full h-full p-3 md:p-4 flex flex-col">
            {/* Header */}
            <div className="mb-3 md:mb-4">
                <button
                    onClick={onNewChat}
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-lg transition duration-200 flex items-center justify-center text-sm md:text-base"
                >
                   <PlusIcon /> <span className="ml-2">New Chat</span>
                </button>
            </div>

            {/* Chat list */}
            <div className="flex-grow overflow-y-auto">
                <p className="text-xs md:text-sm text-gray-400 font-semibold uppercase mb-2 px-2">
                    Recent Chats
                </p>
                <nav className="space-y-1">
                    {chats.map(chat => (
                        <a
                            key={chat._id}
                            href="#"
                            onClick={(e) => { e.preventDefault(); onSelectChat(chat._id); }}
                            className={`block py-2 md:py-2.5 px-3 md:px-4 rounded-md transition duration-200 truncate text-sm md:text-base ${
                                currentChatId === chat._id ? 'bg-blue-600' : 'hover:bg-gray-700'
                            }`}
                        >
                            {chat.title}
                        </a>
                    ))}
                </nav>
            </div>

            {/* Logout button */}
            <div className="mt-auto pt-3 md:pt-4 border-t border-gray-700">
                <button
                    onClick={onLogout}
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 md:py-3 px-3 md:px-4 rounded-lg transition duration-200 flex items-center justify-center text-sm md:text-base"
                >
                    <LogoutIcon /> <span className="ml-2">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
