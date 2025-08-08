import { useState, useRef, useEffect } from "react";
import { Send, Bot } from "lucide-react"; // Added Bot icon

// A small component for the "typing..." animation
const TypingIndicator = () => (
    <div className="flex items-center space-x-1.5">
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
    </div>
);

const TechChatBot = () => {
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Hey! 👋 I’m your Tech Buddy, powered by AI. Ask me anything about technology, or use a suggestion below to start." }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null);

    const quickReplies = ["Guide to AI Tools", "Latest Tech News Summary", "Top Gadget Suggestions"];

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (text) => {
        const trimmedText = text.trim();
        if (!trimmedText) return;

        const userMessage = { sender: "user", text: trimmedText };
        // Add user message and a placeholder for the bot's response
        setMessages(prev => [...prev, userMessage, { sender: "bot", text: "" }]);
        setInput("");

        try {
            const response = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: trimmedText }),
            });

            if (!response.body) throw new Error("Response has no body");

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;

            while (!done) {
                const { value, done: readerDone } = await reader.read();
                done = readerDone;
                const chunk = decoder.decode(value, { stream: !done });
                
                setMessages(prev => {
                    const newMessages = [...prev];
                    const lastMessage = newMessages[newMessages.length - 1];
                    lastMessage.text += chunk;
                    return newMessages;
                });
            }
        } catch (error) {
            console.error("Failed to get bot response:", error);
            setMessages(prev => {
                const newMessages = [...prev];
                const lastMessage = newMessages[newMessages.length - 1];
                lastMessage.text = "Sorry, I'm having trouble connecting. Please check your connection and try again.";
                return newMessages;
            });
        }
    };

    return (
        // Assuming a 64px navbar, this fills the remaining viewport
        <div className="flex flex-col h-[calc(100vh-64px)] bg-black/30 backdrop-blur-sm rounded-lg border border-slate-700/50 shadow-2xl shadow-rose-900/20">
            {/* Header */}
            <header className="flex items-center gap-3 p-4 border-b border-slate-700/50">
                <Bot className="text-rose-400" size={24} />
                <h1 className="text-xl font-bold text-slate-100">Tech Buddy</h1>
            </header>
            
            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex items-end gap-3 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                        {msg.sender === 'bot' && <Bot className="w-7 h-7 p-1.5 rounded-full bg-slate-700 text-rose-400 flex-shrink-0" />}
                        <div className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                            msg.sender === "bot" 
                            ? "bg-slate-800 text-slate-200 rounded-bl-none" 
                            : "bg-rose-600 text-white rounded-br-none"
                        }`}>
                            {msg.text ? <p className="whitespace-pre-wrap">{msg.text}</p> : <TypingIndicator />}
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="px-6 py-4 bg-slate-900/50 border-t border-slate-700/50">
                {/* Quick Replies */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {quickReplies.map((reply, idx) => (
                        <button 
                            key={idx} 
                            onClick={() => handleSend(reply)} 
                            className="bg-slate-800/50 border border-slate-700 text-slate-300 text-sm px-3 py-1.5 rounded-full transition-all hover:bg-rose-500/30 hover:border-rose-500 hover:text-rose-300"
                        >
                            {reply}
                        </button>
                    ))}
                </div>

                {/* Text Input */}
                <div className="flex items-center gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                        placeholder="Ask me about tech..."
                        className="flex-1 bg-slate-800 text-white placeholder-slate-400 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                    />
                    <button 
                        onClick={() => handleSend(input)} 
                        disabled={!input.trim()}
                        className="p-3 bg-rose-600 rounded-lg transition-colors hover:bg-rose-500 disabled:bg-slate-600 disabled:cursor-not-allowed"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TechChatBot;