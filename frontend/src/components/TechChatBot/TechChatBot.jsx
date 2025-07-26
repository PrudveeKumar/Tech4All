import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";

const TechChatBot = () => {
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Hey! 👋 I’m your Tech Buddy. How can I help you today?" }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef(null); // Ref for auto-scrolling

    const quickReplies = ["Guide me on AI Tools", "Give me Tech News Summary", "Suggest Gadgets"];

    // Auto-scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async (text) => {
        if (!text.trim()) return;

        const userMessage = { sender: "user", text };
        // Add user message and a placeholder for the bot's response
        setMessages(prev => [...prev, userMessage, { sender: "bot", text: "" }]);
        setInput("");

        try {
            // Use fetch API to handle streaming response
            const response = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text }),
            });

            if (!response.body) return;

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let done = false;

            while (!done) {
                const { value, done: readerDone } = await reader.read();
                done = readerDone;
                const chunk = decoder.decode(value, { stream: !done });
                
                // Update the last message (the bot's response) with the new chunk
                setMessages(prev => {
                    const lastMessage = prev[prev.length - 1];
                    lastMessage.text += chunk;
                    return [...prev.slice(0, -1), lastMessage];
                });
            }
        } catch (error) {
            console.error("Failed to get bot response:", error);
            setMessages(prev => {
                const lastMessage = prev[prev.length - 1];
                lastMessage.text = "Sorry, something went wrong. Please try again.";
                return [...prev.slice(0, -1), lastMessage];
            });
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-black text-white">
            <div className="p-4 text-xl font-bold border-b border-gray-700">Tech ChatBot 🤖</div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${msg.sender === "bot" ? "bg-gray-800 text-left" : "bg-blue-600 ml-auto text-right"}`}>
                        {msg.text || <span className="animate-pulse">...</span>}
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex flex-wrap gap-2 px-4 py-2 border-t border-gray-700 bg-gray-800">
                {quickReplies.map((reply, idx) => (
                    <button key={idx} onClick={() => handleSend(reply)} className="bg-gray-700 hover:bg-blue-500 transition text-sm px-3 py-1 rounded-full">
                        {reply}
                    </button>
                ))}
            </div>

            <div className="flex items-center px-4 py-3 border-t border-gray-700 bg-gray-900">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-800 text-white p-2 rounded-lg outline-none"
                />
                <button onClick={() => handleSend(input)} className="ml-3 bg-blue-600 p-2 rounded-full hover:bg-blue-500">
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};

export default TechChatBot;