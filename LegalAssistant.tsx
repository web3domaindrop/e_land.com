import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { HistoryIcon, SaveIcon, TrashIcon, BackIcon } from './icons';

type Message = {
    role: 'user' | 'model' | 'error';
    text: string;
};

type SavedChat = {
    id: number;
    timestamp: string;
    messages: Message[];
};

const LegalAssistant: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isHistoryVisible, setIsHistoryVisible] = useState(false);
    const [chatHistory, setChatHistory] = useState<SavedChat[]>([]);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    // Load history from localStorage on initial render
    useEffect(() => {
        try {
            const savedHistory = localStorage.getItem('legalChatHistory');
            if (savedHistory) {
                setChatHistory(JSON.parse(savedHistory));
            }
        } catch (error) {
            console.error("Failed to load chat history:", error);
        }
    }, []);

    // Save history to localStorage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem('legalChatHistory', JSON.stringify(chatHistory));
        } catch (error) {
            console.error("Failed to save chat history:", error);
        }
    }, [chatHistory]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages, isLoading]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        const userMessage: Message = { role: 'user', text: prompt };
        setMessages(prev => [...prev, userMessage]);
        setPrompt('');
        setIsLoading(true);

        try {
            // Fix: Use process.env.API_KEY as per guidelines and remove manual check.
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    systemInstruction: "You are a helpful legal assistant specializing in Bangladeshi land law. Provide clear, concise, and accurate information in the Bengali language. Always state that you are an AI and not a substitute for a human lawyer, and the information should be double-checked with a legal professional.",
                }
            });

            const modelMessage: Message = { role: 'model', text: response.text };
            setMessages(prev => [...prev, modelMessage]);

        } catch (error) {
            console.error(error);
            const errorMessageText = (error as Error).message.includes("API key") 
                ? 'দুঃখিত, API Key কনফিগার করা হয়নি। অ্যাডমিনের সাথে যোগাযোগ করুন।'
                : 'দুঃখিত, একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।';
            const errorMessage: Message = { role: 'error', text: errorMessageText };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveChat = () => {
        if (messages.length === 0) return;
        const newChat: SavedChat = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            messages: messages,
        };
        setChatHistory(prev => [newChat, ...prev]);
        setMessages([]); // Start a new chat
        alert('কথোপকথন সেভ করা হয়েছে!');
    };
    
    const handleLoadChat = (id: number) => {
        const chatToLoad = chatHistory.find(chat => chat.id === id);
        if (chatToLoad) {
            setMessages(chatToLoad.messages);
            setIsHistoryVisible(false);
        }
    };

    const handleDeleteChat = (id: number) => {
        if (window.confirm('আপনি কি এই কথোপকথনটি মুছে ফেলতে চান?')) {
            setChatHistory(prev => prev.filter(chat => chat.id !== id));
        }
    };


    const UserIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );

    const ModelIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.721 16h8.558M12 16V4m0 0L8 8m4-4l4 4" />
        </svg>
    );
    
    if (isHistoryVisible) {
        return (
             <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg">
                <div className="p-4 border-b flex justify-between items-center">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">সেভ করা কথোপকথন</h1>
                    <button onClick={() => setIsHistoryVisible(false)} className="flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                        <BackIcon />
                        <span>চ্যাটে ফিরুন</span>
                    </button>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {chatHistory.length === 0 ? (
                        <p className="text-center text-gray-500">কোনো সেভ করা কথোপকথন নেই।</p>
                    ) : (
                        chatHistory.map(chat => (
                            <div key={chat.id} className="bg-gray-50 p-3 rounded-lg border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                                <div>
                                    <p className="font-semibold text-gray-800 truncate max-w-[200px] sm:max-w-xs">
                                        {chat.messages.find(m => m.role === 'user')?.text || 'Untitled Chat'}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(chat.timestamp).toLocaleString('bn-BD')}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 self-end sm:self-center">
                                    <button onClick={() => handleLoadChat(chat.id)} className="px-3 py-1.5 bg-emerald-600 text-white text-sm rounded-md hover:bg-emerald-700">দেখুন</button>
                                    <button onClick={() => handleDeleteChat(chat.id)} className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200"><TrashIcon /></button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-xl shadow-lg">
            <div className="p-4 border-b flex justify-between items-center">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">আইনি সহকারী (Legal AI Assistant)</h1>
                    <p className="text-gray-600 mt-1 text-sm">বাংলাদেশের ভূমি আইন সম্পর্কে আপনার প্রশ্ন জিজ্ঞাসা করুন।</p>
                </div>
                <button onClick={() => setIsHistoryVisible(true)} title="View Saved Chats" className="flex items-center gap-2 px-3 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
                    <HistoryIcon />
                    <span className="hidden sm:inline">হিস্ট্রি</span>
                </button>
            </div>
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.length === 0 && (
                     <div className="text-center text-gray-500 p-8">
                        কথোপকথন শুরু করতে নিচে প্রশ্ন লিখুন। কথোপকথন শেষে 'সেভ' বাটনে ক্লিক করে সেভ করতে পারবেন।
                    </div>
                )}
                {messages.map((msg, index) => (
                    <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === 'model' && <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full self-start"><ModelIcon /></div>}
                        <div className={`max-w-lg p-3 rounded-xl whitespace-pre-wrap ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-800'} ${msg.role === 'error' ? 'bg-red-100 text-red-700' : ''}`}>
                            {msg.text}
                        </div>
                        {msg.role === 'user' && <div className="p-2 bg-blue-100 text-blue-600 rounded-full self-start"><UserIcon /></div>}
                    </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-3 justify-start">
                        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-full self-start"><ModelIcon /></div>
                        <div className="max-w-lg p-3 rounded-xl bg-gray-100 text-gray-800">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse [animation-delay:0.4s]"></div>
                                <span className="text-gray-500"> ভাবছে...</span>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t bg-gray-50 rounded-b-xl">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                     <button
                        type="button"
                        onClick={handleSaveChat}
                        disabled={isLoading || messages.length === 0}
                        className="p-3 bg-blue-600 text-white rounded-full disabled:bg-gray-400 hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        aria-label="Save Chat"
                        title="চ্যাট সেভ করুন"
                    >
                        <SaveIcon />
                    </button>
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="এখানে আপনার প্রশ্ন লিখুন..."
                        className="flex-1 w-full px-4 py-2 border border-gray-300 rounded-full shadow-sm focus:ring-emerald-500 focus:border-emerald-500"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="p-3 bg-emerald-600 text-white rounded-full disabled:bg-gray-400 hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                        aria-label="Send message"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LegalAssistant;
